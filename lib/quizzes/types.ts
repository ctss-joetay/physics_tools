import type { VectorDiagram } from "./vectors";

/**
 * All text may hold LaTeX: $…$ in a line, $$…$$ on a line of its own.
 * Write it with String.raw so that backslashes survive.
 */

/** What an option shows: text, or a drawing. */
export type Label = string | VectorDiagram;

export type WrongOption = {
  label: Label;
  /** The misconception behind this option. Never gives the answer away. */
  why: string;
};

export type Question = {
  /** Unique within its quiz. */
  id: string;
  prompt: string;
  /** Drawn under the prompt. */
  figure?: VectorDiagram;
  answer: Label;
  wrong: [WrongOption, WrongOption, WrongOption];
  /** How to work it out, stopping short of the answer. */
  approach: string;
};

export type Quiz = {
  /** The last part of the quiz's address: /quick-recall/<slug>. */
  slug: string;
  title: string;
  blurb: string;
  questions: Question[];
};
