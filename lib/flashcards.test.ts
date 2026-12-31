import { describe, expect, it } from "vitest";
import { SYLLABUSES } from "./definitions";
import { returnToStack, shuffle } from "./flashcards";

describe("shuffle", () => {
  it("keeps every card, changes the order and leaves the input alone", () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffle(input, () => 0);
    expect(out).not.toEqual(input);
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });
});

describe("returnToStack", () => {
  it("puts a missed card at least three cards down, up to the bottom", () => {
    expect(returnToStack([1, 2, 3, 4, 5, 6], () => 0)).toEqual([2, 3, 4, 1, 5, 6]);
    expect(returnToStack([1, 2, 3, 4, 5, 6], () => 0.999)).toEqual([2, 3, 4, 5, 6, 1]);
  });

  it("goes to the bottom of a short stack, and a lone card stays", () => {
    expect(returnToStack([1, 2, 3], () => 0)).toEqual([2, 3, 1]);
    expect(returnToStack([1], () => 0)).toEqual([1]);
  });
});

describe("definition lists", () => {
  it("offers K323, K326 and K223 with the number of terms in each list", () => {
    const counts = SYLLABUSES.map((s) => [
      s.code,
      s.chapters.reduce((n, c) => n + c.cards.length, 0),
    ]);
    // Counted from the lists, plus the two extra Radioactivity terms.
    expect(counts).toEqual([
      ["K323", 89],
      ["K326", 73],
      ["K223", 63],
    ]);
  });

  it.each(SYLLABUSES)("$code has no blank or repeated entries", ({ chapters }) => {
    const cards = chapters.flatMap((c) => c.cards);
    expect(cards.every((c) => c.term.trim() && c.definition.trim())).toBe(true);
    expect(new Set(cards.map((c) => c.term)).size).toBe(cards.length);
    expect(new Set(chapters.map((c) => c.name)).size).toBe(chapters.length);
  });

  it.each(SYLLABUSES)("$code Radioactivity has the two added terms", ({ chapters }) => {
    const cards = chapters.find((c) => c.name.includes("Radioactivity"))?.cards;
    expect(cards).toContainEqual({
      term: "Spontaneous",
      definition: "unaffected by environmental conditions",
    });
    expect(cards).toContainEqual({
      term: "Random decay",
      definition: "unable to predict which nucleus decays next or exactly when",
    });
  });
});
