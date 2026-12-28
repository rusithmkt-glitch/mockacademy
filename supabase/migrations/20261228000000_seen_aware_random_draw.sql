-- Seen-aware random draw ---------------------------------------------------------
-- Problem: the simulator ranked every active question by random() with no memory,
-- so a learner's retake repeated ~question_count^2 / bank_size questions (≈16 of 60
-- on the 223-question Foundation pool). Retakers saw the same items 2–3 times.
--
-- Fix: for selection_mode = 'random' papers only, rank questions the learner has
-- ALREADY been served for THIS exam set behind the unseen ones, then random within
-- each group. Unseen questions fill the paper first; seen questions are used only
-- to top up when unseen < question_count. Fixed-mode papers (the benchmark mock)
-- are untouched — their whole point is that the same 60 questions repeat.
--
-- Effect at current sizes: Foundation simulator (bank 223, draw 60) serves three
-- consecutive 100%-fresh papers; each +60 questions adds one more fully-fresh sit.
--
-- This replaces the existing function body from 20261123000000_practitioner_engine.sql
-- verbatim, changing only the draw CTE. Grants/owner are preserved by CREATE OR REPLACE.

create or replace function public.start_exam_attempt(p_exam_slug text)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user uuid := auth.uid();
  v_exam public.exam_sets%rowtype;
  v_attempt public.exam_attempts%rowtype;
  v_attempt_count integer;
  v_mode public.exam_mode;
  v_available integer;
  v_invalid integer;
begin
  if v_user is null then
    raise exception 'not_authenticated' using errcode = 'P0001';
  end if;

  insert into public.profiles (id, email)
  select v_user, coalesce(u.email, '')
  from auth.users u
  where u.id = v_user
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (v_user, 'student')
  on conflict (user_id) do nothing;

  select * into v_exam
  from public.exam_sets
  where slug = p_exam_slug and is_published;

  if not found then
    raise exception 'exam_not_found' using errcode = 'P0001';
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(v_user::text || ':' || v_exam.id::text, 0)
  );

  select * into v_attempt
  from public.exam_attempts
  where user_id = v_user
    and exam_set_id = v_exam.id
    and status = 'in_progress';

  if found then
    if now() > v_attempt.expires_at then
      update public.exam_attempts
      set status = 'expired'
      where id = v_attempt.id;
    else
      return public.attempt_payload(v_attempt.id);
    end if;
  end if;

  select count(*) into v_attempt_count
  from public.exam_attempts
  where user_id = v_user
    and exam_set_id = v_exam.id
    and status in ('in_progress', 'submitted', 'expired');

  if v_attempt_count >= v_exam.max_attempts then
    raise exception 'attempt_limit_reached' using errcode = 'P0001';
  end if;

  select count(*) into v_available
  from public.exam_questions
  where exam_set_id = v_exam.id and is_active;

  if v_available < v_exam.question_count then
    raise exception 'exam_not_ready' using errcode = 'P0001';
  end if;

  v_mode := case
    when (v_attempt_count + 1) <= v_exam.feedback_attempts
      then 'immediate_feedback'::public.exam_mode
    else 'formal'::public.exam_mode
  end;

  insert into public.exam_attempts (
    user_id, exam_set_id, attempt_number, status, mode, started_at, expires_at
  )
  values (
    v_user, v_exam.id, v_attempt_count + 1, 'in_progress', v_mode, now(),
    now() + make_interval(mins => v_exam.duration_minutes)
  )
  returning * into v_attempt;

  with seen as (
    select distinct aq.question_id
    from public.exam_attempt_questions aq
    join public.exam_attempts a on a.id = aq.attempt_id
    where a.user_id = v_user
      and a.exam_set_id = v_exam.id
      and a.id <> v_attempt.id
  ),
  ranked as (
    select
      q.id,
      q.prompt,
      q.topic,
      q.explanation,
      q.kind,
      q.marks,
      q.stems,
      row_number() over (
        order by
          -- unseen-first for randomised papers only; fixed papers keep repeating
          case
            when v_exam.selection_mode = 'random' and s.question_id is not null
              then 1
            else 0
          end,
          case when v_exam.selection_mode = 'random' then random() end,
          q."order",
          q.id
      ) as position
    from public.exam_questions q
    left join seen s on s.question_id = q.id
    where q.exam_set_id = v_exam.id and q.is_active
  ),
  picked as (
    select * from ranked order by position limit v_exam.question_count
  )
  insert into public.exam_attempt_questions (
    attempt_id, question_id, position, prompt, topic, kind, marks, stems,
    options, correct_option_ids, correct_by_stem, explanation
  )
  select
    v_attempt.id,
    p.id,
    p.position,
    p.prompt,
    p.topic,
    p.kind,
    p.marks,
    p.stems,
    coalesce((
      select jsonb_agg(jsonb_build_object('id', o.id, 'label', o.label) order by o."order")
      from public.exam_options o
      where o.question_id = p.id
    ), '[]'::jsonb),
    coalesce((
      select array_agg(o.id::text order by o."order")
      from public.exam_options o
      where o.question_id = p.id and o.is_correct
    ), '{}'::text[]),
    coalesce((
      select jsonb_object_agg(o.matches_stem_id, o.id::text)
      from public.exam_options o
      where o.question_id = p.id and o.matches_stem_id is not null
    ), '{}'::jsonb),
    p.explanation
  from picked p;

  select count(*) into v_invalid
  from public.exam_attempt_questions
  where attempt_id = v_attempt.id
    and (
      (kind = 'single' and (
        jsonb_array_length(options) < 2
        or coalesce(array_length(correct_option_ids, 1), 0) = 0
      ))
      or (kind = 'match' and (
        jsonb_typeof(stems) <> 'array'
        or jsonb_array_length(stems) not between 2 and 6
        or jsonb_array_length(stems) <> marks
        or exists (
          select 1
          from jsonb_array_elements(stems) as s
          where not (correct_by_stem ? (s->>'id'))
        )
      ))
    );

  if v_invalid > 0 then
    raise exception 'exam_not_ready' using errcode = 'P0001';
  end if;

  return public.attempt_payload(v_attempt.id);
end;
$$;
