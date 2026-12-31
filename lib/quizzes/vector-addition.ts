import type { Question, Quiz } from "./types";
import { MISTAKES, RIGHT, sharedSpan, twoVectors, type Vec } from "./vectors";

type Pair = {
  a: Vec;
  b: Vec;
  right: keyof typeof RIGHT;
  wrong: [keyof typeof MISTAKES, keyof typeof MISTAKES, keyof typeof MISTAKES];
};

/**
 * a is drawn in blue and b in orange. All four options use the same method,
 * so a question never mixes parallelograms with head to tail triangles.
 */
export const VECTOR_PAIRS: Pair[] = [
  { a: [4, 0], b: [0, 3], right: "aThenB", wrong: ["reversedTriangle", "joinsHeads", "flipped"] },
  { a: [4, 0], b: [2, 3], right: "parallelogram", wrong: ["otherDiagonal", "reversedParallelogram", "tooShort"] },
  { a: [0, 4], b: [3, 0], right: "bThenA", wrong: ["headToHead", "reversedTriangle", "joinsHeads"] },
  { a: [5, 0], b: [-2, 3], right: "parallelogram", wrong: ["reversedParallelogram", "otherDiagonalBack", "tooLong"] },
  { a: [3, 3], b: [3, -2], right: "aThenB", wrong: ["reversedTriangle", "flipped", "headToHead"] },
  { a: [0, -4], b: [4, 0], right: "parallelogram", wrong: ["otherDiagonal", "tooShort", "tooLong"] },
  { a: [-4, 0], b: [-1, 3], right: "bThenA", wrong: ["flipped", "headToHead", "joinsHeads"] },
  { a: [4, 1], b: [-1, 3], right: "parallelogram", wrong: ["tooShort", "otherDiagonalBack", "reversedParallelogram"] },
  { a: [-3, 3], b: [4, 1], right: "aThenB", wrong: ["reversedTriangle", "joinsHeads", "headToHead"] },
  { a: [-4, -1], b: [1, -3], right: "parallelogram", wrong: ["otherDiagonal", "reversedParallelogram", "tooLong"] },
];

const APPROACH = {
  parallelogram:
    "Complete the parallelogram. Draw the diagonal from the two tails.",
  headToTail:
    "Join them head to tail. Draw from first tail to last head.",
};

function question({ a, b, right, wrong }: Pair): Question {
  const figure = twoVectors(a, b);
  const answer = RIGHT[right](a, b);
  const drawn = wrong.map((name) => MISTAKES[name].draw(a, b));
  const span = sharedSpan([figure, answer, ...drawn]);
  const [x, y, z] = wrong.map((name, i) => ({
    label: { ...drawn[i], span },
    why: MISTAKES[name].why,
  }));
  return {
    id: `(${a}) + (${b})`,
    prompt: "Which diagram adds these two vectors correctly?",
    figure: { ...figure, span },
    answer: { ...answer, span },
    wrong: [x, y, z],
    approach:
      right === "parallelogram" ? APPROACH.parallelogram : APPROACH.headToTail,
  };
}

export const vectorAddition: Quiz = {
  slug: "vector-addition",
  title: "Vector addition",
  blurb: "Pick the diagram with the right resultant, by parallelogram or head to tail.",
  questions: VECTOR_PAIRS.map(question),
};
