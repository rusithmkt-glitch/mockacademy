-- Hotfix: the match branch of save_exam_response ran jsonb_array_elements_text on the
-- stem-selection jsonb OBJECT, so every match-question save failed with SQLSTATE 22023
-- ('cannot extract elements from an object'). Use jsonb_each_text to flatten the map.
create or replace function public.save_exam_response(
  p_attempt_id uuid,
  p_question_id uuid,
  p_selected_option_ids text[],
  p_flagged boolean default false,
  p_selected_by_stem jsonb default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user uuid := auth.uid();
  v_attempt public.exam_attempts%rowtype;
  v_aq public.exam_attempt_questions%rowtype;
  v_selected text[];
  v_stem_selected jsonb := '{}'::jsonb;
begin
  if v_user is null then
    raise exception 'not_authenticated' using errcode = 'P0001';
  end if;

  select * into v_attempt
  from public.exam_attempts
  where id = p_attempt_id and user_id = v_user
  for update;

  if not found then
    raise exception 'attempt_not_found' using errcode = 'P0001';
  end if;

  if v_attempt.status = 'submitted' then
    raise exception 'attempt_already_submitted' using errcode = 'P0001';
  end if;

  if v_attempt.status = 'expired' then
    return jsonb_build_object('status', 'expired');
  end if;

  if now() > v_attempt.expires_at then
    update public.exam_attempts set status = 'expired' where id = v_attempt.id;
    return jsonb_build_object('status', 'expired');
  end if;

  select * into v_aq
  from public.exam_attempt_questions
  where attempt_id = v_attempt.id and question_id = p_question_id;

  if not found then
    raise exception 'question_not_in_attempt' using errcode = 'P0001';
  end if;

  if v_aq.kind = 'match' then
    select coalesce(jsonb_object_agg(key, value), '{}'::jsonb)
    into v_stem_selected
    from jsonb_each(coalesce(p_selected_by_stem, '{}'::jsonb)) as e(key, value)
    where e.value #>> '{}' is not null
      and exists (
        select 1 from jsonb_array_elements(v_aq.stems) as s
        where s->>'id' = e.key
      )
      and exists (
        select 1 from jsonb_array_elements(v_aq.options) as o
        where o->>'id' = e.value #>> '{}'
      );

    v_selected := coalesce(
      (select array_agg(distinct e2.value order by e2.value)
       from jsonb_each_text(v_stem_selected) as e2(key2, value)),
      '{}'::text[]
    );
  else
    select coalesce(array_agg(distinct candidate order by candidate), '{}'::text[])
    into v_selected
    from unnest(coalesce(p_selected_option_ids, '{}'::text[])) as candidate
    where candidate is not null;

    if cardinality(v_selected) > jsonb_array_length(v_aq.options) then
      raise exception 'invalid_option' using errcode = 'P0001';
    end if;

    if exists (
      select 1
      from unnest(v_selected) as chosen
      where not exists (
        select 1 from jsonb_array_elements(v_aq.options) as option
        where option ->> 'id' = chosen
      )
    ) then
      raise exception 'invalid_option' using errcode = 'P0001';
    end if;
  end if;

  insert into public.exam_responses (
    attempt_id, question_id, selected_option_ids, selected_by_stem,
    flagged, answered_at, updated_at
  )
  values (
    v_attempt.id,
    p_question_id,
    v_selected,
    v_stem_selected,
    coalesce(p_flagged, false),
    case when cardinality(v_selected) > 0 then now() end,
    now()
  )
  on conflict (attempt_id, question_id) do update
    set selected_option_ids = excluded.selected_option_ids,
        selected_by_stem = excluded.selected_by_stem,
        flagged = excluded.flagged,
        answered_at = excluded.answered_at,
        updated_at = now();

  return jsonb_build_object(
    'status', 'saved',
    'flagged', coalesce(p_flagged, false),
    'serverTime', now(),
    'remainingSeconds', greatest(0, floor(extract(epoch from (v_attempt.expires_at - now())))::int)
  );
end;
$$;

revoke all on function public.save_exam_response(uuid, uuid, text[], boolean, jsonb) from public, anon;
grant execute on function public.save_exam_response(uuid, uuid, text[], boolean, jsonb) to authenticated;

