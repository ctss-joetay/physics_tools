import type { Label, Question } from "./types";

export type Option = { label: Label; why: string | null };
export type RunQuestion = { question: Question; options: Option[] };

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** One play of a quiz: questions and options in a fresh order. */
export function newRun(
  questions: readonly Question[],
  random: () => number = Math.random,
): RunQuestion[] {
  return shuffle(questions, random).map((question) => ({
    question,
    options: shuffle<Option>(
      [{ label: question.answer, why: null }, ...question.wrong],
      random,
    ),
  }));
}
