import katex from "katex";
import { describe, expect, it } from "vitest";
import { ADVANCED } from "./advanced-conversions";
import { numberTex, quantityTex, UNITS } from "./conversion";
import { QUIZZES } from "./index";
import { splitMath } from "./math";
import { newRun } from "./run";
import { SIMPLE } from "./simple-conversions";
import { VECTOR_PAIRS } from "./vector-addition";
import { addsUp, type VectorDiagram } from "./vectors";

const all = QUIZZES.flatMap((quiz) =>
  quiz.questions.map((q) => ({ name: `${quiz.slug}: ${q.id}`, q })),
);

describe("every question", () => {
  it.each(all)("$name", ({ q }) => {
    const labels = [q.answer, ...q.wrong.map((w) => w.label)];
    expect(new Set(labels.map((l) => JSON.stringify(l))).size).toBe(4);

    const texts = [q.approach, ...q.wrong.map((w) => w.why)];
    const written = labels.filter((l) => typeof l === "string");
    for (const t of [q.prompt, ...written, ...texts]) {
      expect(t).not.toBe("");
      for (const part of splitMath(t)) {
        if (part.kind === "text") expect(part.value).not.toMatch(/[$\\]/);
        else katex.renderToString(part.value, { strict: "error" });
      }
    }
    // Short enough to be read: words only, equations not counted.
    for (const t of texts) {
      const words = splitMath(t)
        .filter((part) => part.kind === "text")
        .map((part) => part.value)
        .join(" ");
      expect(words.split(/\s+/).length).toBeLessThanOrEqual(12);
    }
    // The explanation teaches the approach; it must not hand over the answer.
    if (typeof q.answer !== "string") return;
    const answer = q.answer.replaceAll("$", "");
    for (const t of texts) expect(t).not.toContain(answer);
  });

  it("has ids and slugs that are unique", () => {
    expect(new Set(all.map((a) => a.name)).size).toBe(all.length);
    expect(new Set(QUIZZES.map((q) => q.slug)).size).toBe(QUIZZES.length);
  });
});

describe("conversions", () => {
  it.each([...SIMPLE, ...ADVANCED].map((c) => ({ name: c.from.join(" "), c })))(
    "$name: only the marked answer is right",
    ({ c }) => {
      const right = (Number(c.from[0]) * UNITS[c.from[1]].si) / UNITS[c.to].si;
      expect(Number(c.answer) / right).toBeCloseTo(1, 9);
      for (const [n] of c.wrong) {
        expect(Math.abs(Number(n) / right - 1)).toBeGreaterThan(0.01);
      }
      const texts = [c.approach, ...c.wrong.map(([, why]) => why)];
      const spaced = `${numberTex(c.answer)}${UNITS[c.to].tex.replace("\\text{", "\\text{ ")}`;
      for (const t of texts) expect(t).not.toContain(` ${spaced}`);
    },
  );

  it("typesets numbers", () => {
    expect(numberTex("20000")).toBe("20\\,000");
    expect(numberTex("5000")).toBe("5000");
    expect(numberTex("0.000025")).toBe("0.000\\,025");
    expect(quantityTex("2.5e-4", "m³")).toBe("2.5 \\times 10^{-4}\\ \\text{m}^3");
  });
});

describe("vector addition", () => {
  const quiz = QUIZZES.find((q) => q.slug === "vector-addition")!;

  it.each(quiz.questions.map((q, i) => ({ q, pair: VECTOR_PAIRS[i] })))(
    "$q.id: only the marked diagram adds the two vectors",
    ({ q, pair }) => {
      const right = q.answer as VectorDiagram;
      const wrong = q.wrong.map((w) => w.label as VectorDiagram);
      expect(addsUp(right, pair.a, pair.b)).toBe(true);
      for (const d of wrong) expect(addsUp(d, pair.a, pair.b)).toBe(false);
      // All four options use the same method: only parallelograms have dashes.
      const isParallelogram = (d: VectorDiagram) => d.dashed.length > 0;
      for (const d of wrong) {
        expect(isParallelogram(d)).toBe(isParallelogram(right));
      }
    },
  );
});

it("a run keeps every question and has one right option in each", () => {
  const { questions } = QUIZZES[0];
  const run = newRun(questions);
  expect(new Set(run.map((r) => r.question))).toEqual(new Set(questions));
  for (const { question, options } of run) {
    expect(options).toHaveLength(4);
    expect(options.filter((o) => o.why === null).map((o) => o.label)).toEqual([
      question.answer,
    ]);
  }
});
