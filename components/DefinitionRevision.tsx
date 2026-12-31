"use client";

import { useState } from "react";
import FlashcardStack from "@/components/FlashcardStack";
import { SYLLABUSES, type Card, type Syllabus } from "@/lib/definitions";
import { shuffle } from "@/lib/flashcards";

const PRIMARY =
  "rounded-lg bg-[var(--series-1)] px-5 py-2.5 text-[15px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-40";
const BACK =
  "text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]";

/** Syllabus → chapters → flashcards, all on one page. */
export default function DefinitionRevision() {
  const [syllabus, setSyllabus] = useState<Syllabus | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [deck, setDeck] = useState<Card[] | null>(null);

  if (!syllabus) {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-xl font-semibold tracking-tight">
            Definition revision
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)]">
            Choose your syllabus.
          </p>
        </header>
        <div className="grid gap-3 sm:grid-cols-3">
          {SYLLABUSES.map((s) => (
            <button
              key={s.code}
              type="button"
              onClick={() => {
                setSyllabus(s);
                setSelected([]);
              }}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] px-4 py-8 text-2xl font-semibold transition hover:border-[var(--series-1)]"
            >
              {s.code}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (deck) {
    return (
      <div className="space-y-4">
        <button type="button" className={BACK} onClick={() => setDeck(null)}>
          ← Chapters
        </button>
        <h1 className="sr-only">{syllabus.code} flashcards</h1>
        <FlashcardStack deck={deck} />
      </div>
    );
  }

  const toggle = (name: string) =>
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );

  const practise = () =>
    setDeck(
      shuffle(
        syllabus.chapters
          .filter((c) => selected.includes(c.name))
          .flatMap((c) => c.cards),
      ),
    );

  return (
    <div className="space-y-3">
      <button type="button" className={BACK} onClick={() => setSyllabus(null)}>
        ← Syllabus
      </button>
      {/* Sticky, so Practice stays in reach at the end of a long list. */}
      <header className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-4 bg-[var(--page)] px-4 py-3">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">
            {syllabus.code} chapters
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)]">
            Tap the chapters you want to revise.
          </p>
        </div>
        <button
          type="button"
          className={PRIMARY}
          disabled={selected.length === 0}
          onClick={practise}
        >
          Practice
        </button>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {syllabus.chapters.map(({ name }) => {
          const on = selected.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(name)}
              className={`rounded-xl border px-4 py-4 text-left text-[15px] font-medium transition ${
                on
                  ? "border-[var(--series-1)] bg-[var(--series-1)] text-white"
                  : "border-[var(--border)] bg-[var(--gridline)] text-[var(--text-secondary)]"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
