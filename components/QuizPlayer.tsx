"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import MathText from "@/components/MathText";
import VectorDrawing from "@/components/VectorDrawing";
import { newRun, type RunQuestion } from "@/lib/quizzes/run";
import type { Label, Question } from "@/lib/quizzes/types";

/** How long the green light shows before the next question. */
const CELEBRATE_MS = 1400;
/** How long the explanation must stay up before another try. */
const READ_SECONDS = 5;

const PRAISE = ["Correct!", "Nice one!", "Spot on!", "Got it!", "Great work!"];

/** Each option keeps its colour and shape wherever it lands. */
const TILES = [
  { colour: "#d01937", shape: "M12 3 22 21H2Z" },
  { colour: "#1460c4", shape: "M12 1 23 12 12 23 1 12Z" },
  { colour: "#a86500", shape: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" },
  { colour: "#23800b", shape: "M3 3H21V21H3Z" },
];

const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 53) % 400}ms`,
  colour: ["#ffffff", "#ffd23f", "#ff6b8b", "#7cc4ff"][i % 4],
}));

const PRIMARY =
  "rounded-lg bg-[var(--series-1)] px-5 py-3 text-[15px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-50";

type Phase = "asking" | "right" | "wrong";

export default function QuizPlayer({ questions }: { questions: Question[] }) {
  // Shuffled in the browser only, so the server's page always matches.
  const [run, setRun] = useState<RunQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("asking");
  const [picked, setPicked] = useState(0);
  /** Options already tried and explained on this question. */
  const [ruledOut, setRuledOut] = useState<number[]>([]);
  const [firstTry, setFirstTry] = useState(0);

  const start = () => {
    setRun(newRun(questions));
    setIndex(0);
    setPhase("asking");
    setRuledOut([]);
    setFirstTry(0);
  };

  useEffect(start, [questions]);

  useEffect(() => {
    if (phase !== "right") return;
    const timer = setTimeout(() => {
      setIndex((i) => i + 1);
      setRuledOut([]);
      setPhase("asking");
    }, CELEBRATE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  if (!run) return <div className="min-h-96" />;

  if (index >= run.length) {
    return (
      <div role="status" className="space-y-6 py-16 text-center">
        <p className="text-2xl font-semibold tracking-tight">Quiz complete!</p>
        <p>
          <span className="tabular block text-5xl font-bold">
            {firstTry} / {run.length}
          </span>
          <span className="mt-2 block text-[15px] text-[var(--text-secondary)]">
            right on the first try
          </span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" className={PRIMARY} onClick={start}>
            Play again
          </button>
          <Link
            href="/quick-recall"
            className="rounded-lg border border-[var(--border)] px-5 py-3 text-[15px] font-medium"
          >
            More quizzes
          </Link>
        </div>
      </div>
    );
  }

  const { question, options } = run[index];
  const drawn = options.some((o) => typeof o.label !== "string");

  const choose = (i: number) => {
    if (phase !== "asking") return;
    setPicked(i);
    if (options[i].why === null) {
      if (ruledOut.length === 0) setFirstTry((n) => n + 1);
      setPhase("right");
    } else {
      setRuledOut((r) => [...r, i]);
      setPhase("wrong");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--gridline)]">
          <div
            className="h-full rounded-full bg-[var(--series-1)] transition-[width]"
            style={{ width: `${(index / run.length) * 100}%` }}
          />
        </div>
        <p
          data-testid="progress"
          className="tabular text-[13px] text-[var(--text-secondary)]"
        >
          {index + 1} of {run.length}
        </p>
      </div>

      <div
        data-testid="question"
        className={`flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] px-4 text-center font-semibold ${
          question.figure ? "py-3 text-lg sm:text-xl" : "text-2xl sm:text-4xl"
        } ${phase === "wrong" ? "min-h-20" : "min-h-40 sm:min-h-56"}`}
      >
        <div>
          <MathText>{question.prompt}</MathText>
          {question.figure && (
            <VectorDrawing
              diagram={question.figure}
              className={`mx-auto ${phase === "wrong" ? "w-36" : "w-44 sm:w-72"}`}
            />
          )}
        </div>
      </div>

      {phase === "wrong" ? (
        <Explanation
          label={options[picked].label}
          why={options[picked].why ?? ""}
          approach={question.approach}
          onRetry={() => setPhase("asking")}
        />
      ) : (
        <div
          className={`grid gap-3 ${drawn ? "grid-cols-2" : "sm:grid-cols-2"}`}
        >
          {options.map((option, i) => {
            const tried = ruledOut.includes(i);
            return (
              <button
                key={`${index}-${i}`}
                type="button"
                data-testid="option"
                disabled={tried || phase !== "asking"}
                onClick={() => choose(i)}
                style={{ backgroundColor: TILES[i].colour }}
                className={`flex min-h-16 rounded-xl text-left ${
                  drawn
                    ? "flex-col gap-2 p-2 pb-3 sm:flex-row sm:p-3 sm:pb-4"
                    : "items-center gap-4 px-4 py-3"
                } text-xl font-semibold text-white shadow-[inset_0_-4px_0_rgba(0,0,0,0.25)] transition active:translate-y-0.5 sm:min-h-28 sm:text-2xl ${
                  tried ? "opacity-30" : "hover:brightness-110"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-6 shrink-0 fill-white sm:size-8"
                >
                  <path d={TILES[i].shape} />
                </svg>
                <OptionLabel label={option.label} />
                {tried && !drawn && (
                  <span className="ml-auto text-[14px]">Tried</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {phase === "right" && (
        <div
          role="status"
          data-testid="correct"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#1c8a1c] text-white"
        >
          {CONFETTI.map((c, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="quiz-confetti absolute top-0 h-4 w-2.5 rounded-sm"
              style={{
                left: c.left,
                animationDelay: c.delay,
                backgroundColor: c.colour,
              }}
            />
          ))}
          <div className="quiz-pop text-center">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="mx-auto size-28 fill-none stroke-white stroke-[3]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 13l5 5L20 7" />
            </svg>
            <p className="text-4xl font-bold">
              {PRAISE[index % PRAISE.length]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function OptionLabel({ label }: { label: Label }) {
  if (typeof label === "string") {
    return (
      <span>
        <MathText>{label}</MathText>
      </span>
    );
  }
  return (
    <span className="block w-full rounded-lg bg-[var(--surface-1)]">
      <VectorDrawing diagram={label} className="w-full" />
    </span>
  );
}

function Explanation({
  label,
  why,
  approach,
  onRetry,
}: {
  label: Label;
  why: string;
  approach: string;
  onRetry: () => void;
}) {
  const [seconds, setSeconds] = useState(READ_SECONDS);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <section
      role="alert"
      data-testid="explanation"
      className="overflow-hidden rounded-2xl border-2 border-[var(--critical)] bg-[var(--surface-1)]"
    >
      <p className="flex flex-wrap items-center gap-x-3 bg-[#c22f2f] px-5 py-3 text-lg font-semibold text-white">
        <span aria-hidden="true">✕</span>
        <span>
          {typeof label === "string" ? (
            <>
              Not <MathText>{label}</MathText>
            </>
          ) : (
            "Not this one"
          )}
        </span>
      </p>
      <div className="space-y-5 p-5 text-[16px] leading-relaxed">
        {typeof label !== "string" && (
          <VectorDrawing diagram={label} className="mx-auto w-52 sm:w-72" />
        )}
        <div className="space-y-1">
          <h2 className="font-semibold">Why this is wrong</h2>
          <div>
            <MathText>{why}</MathText>
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="font-semibold">How to work it out</h2>
          <div>
            <MathText>{approach}</MathText>
          </div>
        </div>
        <button
          type="button"
          className={`${PRIMARY} w-full`}
          disabled={seconds > 0}
          onClick={onRetry}
        >
          {seconds > 0 ? `Read this first (${seconds})` : "Try again"}
        </button>
      </div>
    </section>
  );
}
