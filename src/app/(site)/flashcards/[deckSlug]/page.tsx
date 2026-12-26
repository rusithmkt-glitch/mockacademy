import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Layers, Repeat2, SquareStack } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { PageMotion } from "@/components/motion/page-motion";
import { FlashcardTrainer } from "@/components/flashcards/flashcard-trainer";
import { Badge } from "@/components/ui/badge";
import { getFlashcardDeckBySlug } from "@/data/flashcards/prince2-foundation";

type Params = { deckSlug: string };

// The trainer is fully client-driven once mounted; a blocking navigation
// keeps the dynamic slug out of instant-shell validation.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { deckSlug } = await params;
  const deck = getFlashcardDeckBySlug(deckSlug);
  if (!deck) return {};
  return {
    title: `${deck.title} — free revision deck`,
    description: deck.description,
  };
}

export default async function FlashcardsPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { deckSlug } = await params;
  const deck = getFlashcardDeckBySlug(deckSlug);
  if (!deck) notFound();

  return (
    <>
      <main id="main" className="flex-1">
        <PageMotion />
        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="dot-grid absolute -left-8 top-10 h-64 w-72 opacity-20"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 top-24 size-72 rounded-full bg-lilac/60 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 left-1/4 size-64 rounded-full bg-mint-soft blur-3xl"
          />

          <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 lg:pb-24">
            <nav
              aria-label="Breadcrumb"
              className="text-[0.7rem] text-muted-foreground"
            >
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="transition-colors hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  Flashcards
                </li>
              </ol>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2" data-hero-item>
                  <Badge tone="lavender">Flashcards</Badge>
                  <Badge tone="outline">PRINCE2 7th edition</Badge>
                  <Badge tone="navy">Free</Badge>
                </div>
                <h1
                  className="display mt-4 text-balance text-3xl leading-[1.12] text-foreground sm:text-4xl lg:text-[2.75rem]"
                  data-hero-item
                >
                  {deck.title}
                </h1>
                <p
                  className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground"
                  data-hero-item
                >
                  {deck.description}
                </p>
                <div
                  className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.72rem] text-muted-foreground"
                  data-hero-item
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SquareStack className="size-3.5 text-plum" aria-hidden="true" />
                    {deck.cards.length} cards, full syllabus
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="size-3.5 text-plum" aria-hidden="true" />
                    Flip to reveal each answer
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Repeat2 className="size-3.5 text-plum" aria-hidden="true" />
                    Missed cards come back next round
                  </span>
                </div>
              </div>

              <div className="relative hidden h-64 lg:block" aria-hidden="true" data-hero-visual>
                <div
                  data-float
                  className="absolute left-8 top-10 w-64 -rotate-6 rounded-3xl border border-border bg-card p-5 shadow-soft"
                >
                  <span className="text-[0.6rem] font-semibold tracking-[0.18em] text-plum uppercase">
                    Question
                  </span>
                  <p className="mt-2 text-sm leading-snug text-foreground">
                    What are the six aspects of project performance for which
                    tolerances are set?
                  </p>
                </div>
                <div
                  data-float
                  className="absolute right-4 top-24 w-64 rotate-3 rounded-3xl border border-mint/40 bg-gradient-to-br from-mint-soft via-card to-lilac/60 p-5 shadow-soft"
                >
                  <span className="text-[0.6rem] font-semibold tracking-[0.18em] text-[#0f6b52] uppercase">
                    Answer
                  </span>
                  <p className="mt-2 text-sm leading-snug text-foreground">
                    Time, Cost, Quality, Scope, Benefits, and Risk.
                  </p>
                </div>
                <div
                  data-float
                  className="absolute bottom-0 left-1/2 w-40 -translate-x-1/2 rotate-1 rounded-2xl bg-navy px-4 py-3 text-center shadow-soft"
                >
                  <span className="text-[0.65rem] font-semibold text-white">
                    Know · Not sure · Don&apos;t know
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-14">
              <FlashcardTrainer deck={deck} />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
