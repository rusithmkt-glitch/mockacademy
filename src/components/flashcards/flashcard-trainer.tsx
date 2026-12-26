"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  HelpCircle,
  PartyPopper,
  RotateCcw,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FlashcardDeck, FlashcardGrade } from "@/data/flashcards/prince2-foundation";

type Phase = "study" | "summary";

type Session = {
  round: number;
  queue: string[];
  pos: number;
  grades: Record<string, FlashcardGrade>;
  missed: string[];
  phase: Phase;
};

const GRADE_META: Record<
  FlashcardGrade,
  { label: string; className: string }
> = {
  dontknow: {
    label: "Don't know",
    className:
      "border-plum/25 bg-plum/10 text-plum hover:bg-plum/20 hover:text-plum",
  },
  unsure: {
    label: "Not sure",
    className:
      "border-amber/40 bg-amber-soft text-[#8a5a00] hover:bg-amber/25 hover:text-[#8a5a00]",
  },
  know: {
    label: "Know",
    className:
      "border-mint/50 bg-mint-soft text-[#0f6b52] hover:bg-mint/30 hover:text-[#0f6b52]",
  },
};

function freshSession(deck: FlashcardDeck): Session {
  return {
    round: 1,
    queue: deck.cards.map((card) => card.id),
    pos: 0,
    grades: {},
    missed: [],
    phase: "study",
  };
}

function storageKey(slug: string) {
  return `ma-flashcards:v1:${slug}`;
}

function loadSession(slug: string, deck: FlashcardDeck): Session {
  if (typeof window === "undefined") return freshSession(deck);
  try {
    const raw = window.localStorage.getItem(storageKey(slug));
    if (!raw) return freshSession(deck);
    const saved = JSON.parse(raw) as Session;
    const validIds = new Set(deck.cards.map((card) => card.id));
    if (
      !Array.isArray(saved.queue) ||
      saved.queue.length === 0 ||
      !saved.queue.every((id) => validIds.has(id)) ||
      typeof saved.pos !== "number" ||
      saved.pos < 0 ||
      saved.pos >= saved.queue.length
    ) {
      return freshSession(deck);
    }
    return { ...freshSession(deck), ...saved };
  } catch {
    return freshSession(deck);
  }
}

export function FlashcardTrainer({ deck }: { deck: FlashcardDeck }) {
  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const [session, setSession] = useState<Session>(() =>
    loadSession(deck.slug, deck),
  );
  const [flipped, setFlipped] = useState(false);
  const [restored] = useState(
    () => typeof window !== "undefined" && Boolean(window.localStorage.getItem(storageKey(deck.slug))),
  );

  const innerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  const byId = useMemo(
    () => new Map(deck.cards.map((card) => [card.id, card])),
    [deck],
  );
  const card = byId.get(session.queue[session.pos]);
  const total = session.queue.length;
  const answered = Object.keys(session.grades).length;

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey(deck.slug), JSON.stringify(session));
    } catch {
      /* private browsing: session simply will not persist */
    }
  }, [session, deck.slug]);

  const setFlip = useCallback(
    (next: boolean) => {
      setFlipped(next);
      if (!innerRef.current) return;
      if (reduced) {
        gsap.set(innerRef.current, { rotationY: next ? 180 : 0 });
        return;
      }
      gsap.to(innerRef.current, {
        rotationY: next ? 180 : 0,
        duration: 0.65,
        ease: "power2.inOut",
      });
    },
    [reduced],
  );

  useEffect(() => {
    if (!barRef.current) return;
    const pct = total ? ((session.pos + (session.phase === "study" ? 0 : 1)) / total) * 100 : 0;
    if (reduced) {
      gsap.set(barRef.current, { width: `${pct}%` });
      return;
    }
    gsap.to(barRef.current, { width: `${pct}%`, duration: 0.5, ease: "power2.out" });
  }, [session.pos, session.phase, total, reduced]);

  const goTo = useCallback(
    (nextPos: number, mutate?: (s: Session) => Session) => {
      const swap = () => {
        setSession((s) => {
          const base = mutate ? mutate(s) : s;
          return { ...base, pos: nextPos };
        });
        setFlip(false);
        if (stageRef.current && !reduced) {
          gsap.fromTo(
            stageRef.current,
            { x: 46, autoAlpha: 0, rotate: 1.2 },
            { x: 0, autoAlpha: 1, rotate: 0, duration: 0.45, ease: "power3.out", clearProps: "rotate" },
          );
        }
      };
      if (stageRef.current && !reduced) {
        gsap.to(stageRef.current, {
          x: -46,
          autoAlpha: 0,
          duration: 0.2,
          ease: "power2.in",
          onComplete: swap,
        });
      } else {
        swap();
      }
    },
    [reduced, setFlip],
  );

  const endRound = useCallback(() => {
    setSession((s) => ({ ...s, phase: "summary" }));
    setFlipped(false);
  }, []);

  const grade = useCallback(
    (value: FlashcardGrade) => {
      if (!card) return;
      const id = card.id;
      const last = session.pos >= total - 1;
      const mutate = (s: Session): Session => ({
        ...s,
        grades: { ...s.grades, [id]: value },
        missed:
          value === "know" ? s.missed.filter((m) => m !== id) : [...s.missed.filter((m) => m !== id), id],
      });
      if (last) {
        setSession((s) => ({ ...mutate(s), phase: "summary" }));
        setFlipped(false);
      } else {
        goTo(session.pos + 1, mutate);
      }
    },
    [card, goTo, session.pos, total],
  );

  const startReviewRound = useCallback(() => {
    setSession((s) => ({
      ...s,
      round: s.round + 1,
      queue: s.missed,
      missed: [],
      pos: 0,
      phase: "study",
    }));
    setFlipped(false);
  }, []);

  const restart = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey(deck.slug));
    } catch {
      /* ignore */
    }
    setSession(freshSession(deck));
    setFlipped(false);
  }, [deck]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (session.phase !== "study") return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setFlip(!flipped);
      } else if (event.key === "ArrowRight") {
        if (session.pos < total - 1) goTo(session.pos + 1);
      } else if (event.key === "ArrowLeft") {
        if (session.pos > 0) goTo(session.pos - 1);
      } else if (event.key === "1") {
        grade("dontknow");
      } else if (event.key === "2") {
        grade("unsure");
      } else if (event.key === "3") {
        grade("know");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped, goTo, grade, session.phase, session.pos, setFlip, total]);

  const counts = useMemo(() => {
    const base = { know: 0, unsure: 0, dontknow: 0 };
    for (const id of session.queue) {
      const g = session.grades[id];
      if (g) base[g] += 1;
    }
    return base;
  }, [session.grades, session.queue]);

  const perfect = session.phase === "summary" && session.missed.length === 0;

  useEffect(() => {
    if (!perfect || reduced || !burstRef.current) return;
    const host = burstRef.current;
    const colours = ["#F2C230", "#A65EA4", "#EE3F80", "#1F2B59", "#00BFA5"];
    const pieces = Array.from({ length: 36 }, (_, i) => {
      const el = document.createElement("span");
      el.className = "absolute left-1/2 top-1/2 size-2.5 rounded-[3px]";
      el.style.backgroundColor = colours[i % colours.length];
      host.appendChild(el);
      return el;
    });
    gsap.fromTo(
      pieces,
      { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 },
      {
        x: () => gsap.utils.random(-220, 220),
        y: () => gsap.utils.random(-190, 140),
        scale: () => gsap.utils.random(0.7, 1.5),
        rotation: () => gsap.utils.random(-320, 320),
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        stagger: 0.015,
        onComplete: () => pieces.forEach((el) => el.remove()),
      },
    );
  }, [perfect, reduced]);

  const roundLabel =
    session.round === 1 ? "Full deck" : `Round ${session.round} · missed cards`;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-10 size-56 rounded-full bg-lilac/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 bottom-6 size-52 rounded-full bg-mint-soft blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-navy px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-white">
              {roundLabel}
            </span>
            <span className="rounded-full border border-border bg-card px-3 py-1 text-[0.68rem] font-medium text-muted-foreground">
              {deck.cards.length} cards
            </span>
            {restored && session.phase === "study" && (answered > 0 || session.pos > 0) ? (
              <span className="text-[0.68rem] text-muted-foreground">
                Session restored
              </span>
            ) : null}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={restart}
            className="text-muted-foreground"
          >
            <RotateCcw aria-hidden="true" />
            Start over
          </Button>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-border/60">
          <div
            ref={barRef}
            className="h-full rounded-full bg-gradient-to-r from-plum via-magenta to-gold"
            style={{ width: 0 }}
          />
        </div>

        {session.phase === "study" && card ? (
          <>
            <div className="mt-3 flex items-center justify-between text-[0.7rem] font-medium text-muted-foreground">
              <span>
                Card {session.pos + 1} of {total}
              </span>
              <span className="hidden sm:inline">
                Space to flip · 1 / 2 / 3 to grade
              </span>
            </div>

            <div className="mt-4 [perspective:1800px]">
              <div ref={stageRef}>
                <button
                  type="button"
                  onClick={() => setFlip(!flipped)}
                  aria-label={flipped ? "Show question" : "Show answer"}
                  className="block w-full cursor-pointer text-left focus-visible:outline-none"
                >
                  <div
                    ref={innerRef}
                    className="relative min-h-[340px] w-full [transform-style:preserve-3d] sm:min-h-[380px]"
                  >
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border bg-card p-7 shadow-soft [backface-visibility:hidden] sm:p-10">
                      <div
                        aria-hidden="true"
                        className="dot-grid absolute right-6 top-6 h-24 w-28 opacity-25"
                      />
                      <span className="text-[0.68rem] font-semibold tracking-[0.18em] text-plum uppercase">
                        Question
                      </span>
                      <p className="font-heading text-balance text-xl leading-snug text-foreground sm:text-2xl">
                        {card.front}
                      </p>
                      <span className="text-center text-[0.72rem] text-muted-foreground">
                        Tap card to see the answer
                      </span>
                    </div>
                    <div
                      aria-hidden={!flipped}
                      className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[2rem] border border-mint/40 bg-gradient-to-br from-mint-soft via-card to-lilac/60 p-7 shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-10"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 size-40 rounded-full bg-mint/25 blur-2xl"
                      />
                      <span className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#0f6b52] uppercase">
                        Answer
                      </span>
                      <p className="whitespace-pre-line text-pretty text-base leading-relaxed text-foreground sm:text-lg">
                        {card.back}
                      </p>
                      <span className="text-center text-[0.72rem] text-muted-foreground">
                        Grade yourself honestly, then move on
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon-lg"
                aria-label="Previous card"
                disabled={session.pos === 0}
                onClick={() => goTo(session.pos - 1)}
                className="rounded-full text-muted-foreground"
              >
                <ArrowLeft aria-hidden="true" />
              </Button>
              {(["dontknow", "unsure", "know"] as FlashcardGrade[]).map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant="outline"
                  size="cta"
                  onClick={() => grade(value)}
                  className={GRADE_META[value].className}
                >
                  {value === "dontknow" ? (
                    <X aria-hidden="true" />
                  ) : value === "unsure" ? (
                    <HelpCircle aria-hidden="true" />
                  ) : (
                    <Check aria-hidden="true" />
                  )}
                  {GRADE_META[value].label}
                </Button>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="icon-lg"
                aria-label="Next card"
                disabled={session.pos >= total - 1}
                onClick={() => goTo(session.pos + 1)}
                className="rounded-full text-muted-foreground"
              >
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </>
        ) : (
          <section
            aria-label="Round summary"
            className="relative mt-6 overflow-hidden rounded-[2rem] border border-border bg-card p-8 text-center shadow-soft sm:p-12"
          >
            <div ref={burstRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute -left-16 -top-16 size-48 rounded-full bg-gold/25 blur-3xl"
            />
            {perfect ? (
              <PartyPopper className="mx-auto size-10 text-plum" aria-hidden="true" />
            ) : null}
            <h2 className="display mt-4 text-2xl text-foreground sm:text-3xl">
              {perfect
                ? session.round === 1
                  ? "Clean sweep — every card known"
                  : "Missed cards cleared"
                : `Round ${session.round} complete`}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[0.85rem] leading-relaxed text-muted-foreground">
              {perfect
                ? "You graded every card in this round as known. That is the whole point of the deck — now go prove it under exam conditions."
                : "Cards you were unsure about come back in the next round until they stick."}
            </p>
            <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
              {(
                [
                  ["know", "Known", counts.know],
                  ["unsure", "Not sure", counts.unsure],
                  ["dontknow", "Don't know", counts.dontknow],
                ] as [FlashcardGrade, string, number][]
              ).map(([key, label, value]) => (
                <div
                  key={key}
                  className={`rounded-2xl border p-4 ${
                    key === "know"
                      ? "border-mint/50 bg-mint-soft"
                      : key === "unsure"
                        ? "border-amber/40 bg-amber-soft"
                        : "border-plum/25 bg-plum/10"
                  }`}
                >
                  <div className="font-heading text-2xl text-foreground">{value}</div>
                  <div className="mt-1 text-[0.66rem] font-semibold tracking-wide text-muted-foreground uppercase">
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {session.missed.length > 0 ? (
                <Button type="button" variant="navy" size="cta" onClick={startReviewRound}>
                  <RotateCcw aria-hidden="true" />
                  Practise the {session.missed.length} you missed
                </Button>
              ) : null}
              <Button type="button" variant="outline" size="cta" onClick={restart}>
                Restart deck
              </Button>
              <Link
                href="/mock-exams/prince2-foundation-exam-simulator"
                className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-plum underline-offset-4 hover:underline"
              >
                Sit the simulator next
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
