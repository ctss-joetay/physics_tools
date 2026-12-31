/** Stack logic for the flashcards. The first item is the card on show. */

export type Rng = () => number;

/** How many other cards come up before a missed card can return. */
const MIN_GAP = 3;

/** A shuffled copy (Fisher–Yates). */
export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Moves the top card back into the stack at a random depth, at least
 * MIN_GAP cards down, or to the bottom when fewer cards than that are left.
 */
export function returnToStack<T>(
  stack: readonly T[],
  rng: Rng = Math.random,
): T[] {
  if (stack.length < 2) return [...stack];
  const [top, ...rest] = stack;
  const min = Math.min(MIN_GAP, rest.length);
  const at = min + Math.floor(rng() * (rest.length - min + 1));
  return [...rest.slice(0, at), top, ...rest.slice(at)];
}
