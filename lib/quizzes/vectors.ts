/** A point or a vector, with y pointing up. */
export type Vec = readonly [x: number, y: number];

export type Arrow = { from: Vec; to: Vec; kind: "a" | "b" | "resultant" };

export type VectorDiagram = {
  /** Read out by a screen reader in place of the drawing. */
  alt: string;
  arrows: Arrow[];
  /** Construction lines, such as the far sides of a parallelogram. */
  dashed: [Vec, Vec][];
  /** Width of the drawing in vector units, so that lengths can be compared. */
  span: number;
};

type Drawing = Omit<VectorDiagram, "span">;

const O: Vec = [0, 0];
export const add = (p: Vec, q: Vec): Vec => [p[0] + q[0], p[1] + q[1]];
export const minus = (p: Vec, q: Vec): Vec => [p[0] - q[0], p[1] - q[1]];
const scale = (p: Vec, k: number): Vec => [p[0] * k, p[1] * k];
const same = (p: Vec, q: Vec) =>
  Math.hypot(...minus(p, q)) < 1e-9;

const tails = (a: Vec, b: Vec): Arrow[] => [
  { from: O, to: a, kind: "a" },
  { from: O, to: b, kind: "b" },
];
const farSides = (a: Vec, b: Vec): [Vec, Vec][] => [
  [a, add(a, b)],
  [b, add(a, b)],
];
const resultant = (from: Vec, to: Vec): Arrow => ({
  from,
  to,
  kind: "resultant",
});

export const twoVectors = (a: Vec, b: Vec): Drawing => ({
  alt: "Two vectors drawn from the same point",
  arrows: tails(a, b),
  dashed: [],
});

/** The two ways of adding that are taught. */
export const RIGHT = {
  parallelogram: (a: Vec, b: Vec): Drawing => ({
    alt: "Parallelogram, with the resultant from the two tails to the opposite corner",
    arrows: [...tails(a, b), resultant(O, add(a, b))],
    dashed: farSides(a, b),
  }),
  /** Head to tail, blue vector first. */
  aThenB: (a: Vec, b: Vec): Drawing => ({
    alt: "Vectors head to tail, with the resultant from the first tail to the last head",
    arrows: [
      { from: O, to: a, kind: "a" },
      { from: a, to: add(a, b), kind: "b" },
      resultant(O, add(a, b)),
    ],
    dashed: [],
  }),
  /** Head to tail, orange vector first. */
  bThenA: (a: Vec, b: Vec): Drawing => ({
    alt: "Vectors head to tail, with the resultant from the first tail to the last head",
    arrows: [
      { from: O, to: b, kind: "b" },
      { from: b, to: add(a, b), kind: "a" },
      resultant(O, add(a, b)),
    ],
    dashed: [],
  }),
};

type Mistake = { draw: (a: Vec, b: Vec) => Drawing; why: string };

/** The mistakes that students make, one drawing for each. */
export const MISTAKES = {
  reversedTriangle: {
    draw: (a, b) => ({
      alt: "Vectors head to tail, with the resultant from the last head to the first tail",
      arrows: [
        { from: O, to: a, kind: "a" },
        { from: a, to: add(a, b), kind: "b" },
        resultant(add(a, b), O),
      ],
      dashed: [],
    }),
    why: "The resultant points backwards. It should go from start to end.",
  },
  reversedParallelogram: {
    draw: (a, b) => ({
      alt: "Parallelogram, with the resultant from the opposite corner to the two tails",
      arrows: [...tails(a, b), resultant(add(a, b), O)],
      dashed: farSides(a, b),
    }),
    why: "The resultant points backwards. It should start at the two tails.",
  },
  otherDiagonal: {
    draw: (a, b) => ({
      alt: "Parallelogram, with the resultant from one head to the other head",
      arrows: [...tails(a, b), resultant(a, b)],
      dashed: farSides(a, b),
    }),
    why: "That is the wrong diagonal. It joins the two heads.",
  },
  joinsHeads: {
    draw: (a, b) => ({
      alt: "Vectors tail to tail, with the resultant from one head to the other head",
      arrows: [...tails(a, b), resultant(a, b)],
      dashed: [],
    }),
    why: "These vectors are tail to tail, not head to tail.",
  },
  flipped: {
    draw: (a, b) => ({
      alt: "Vectors head to tail, with the second one reversed, and the resultant from the first tail to the last head",
      arrows: [
        { from: O, to: a, kind: "a" },
        { from: a, to: minus(a, b), kind: "b" },
        resultant(O, minus(a, b)),
      ],
      dashed: [],
    }),
    why: "The orange vector was flipped. Moving it must not turn it.",
  },
  headToHead: {
    draw: (a, b) => ({
      alt: "Vectors head to head, with the resultant from one tail to the other tail",
      arrows: [
        { from: O, to: a, kind: "a" },
        { from: minus(a, b), to: a, kind: "b" },
        resultant(O, minus(a, b)),
      ],
      dashed: [],
    }),
    why: "These vectors meet head to head, not head to tail.",
  },
  otherDiagonalBack: {
    draw: (a, b) => ({
      alt: "Parallelogram, with the resultant from one head to the other head",
      arrows: [...tails(a, b), resultant(b, a)],
      dashed: farSides(a, b),
    }),
    why: "That is the wrong diagonal. It joins the two heads.",
  },
  tooShort: {
    draw: (a, b) => ({
      alt: "Parallelogram, with a resultant that stops before the opposite corner",
      arrows: [...tails(a, b), resultant(O, scale(add(a, b), 0.6))],
      dashed: farSides(a, b),
    }),
    why: "The resultant is too short. It must reach the opposite corner.",
  },
  tooLong: {
    draw: (a, b) => ({
      alt: "Parallelogram, with a resultant that goes past the opposite corner",
      arrows: [...tails(a, b), resultant(O, scale(add(a, b), 1.35))],
      dashed: farSides(a, b),
    }),
    why: "The resultant is too long. It must stop at the opposite corner.",
  },
} satisfies Record<string, Mistake>;

/** Lowest and highest x and y in a drawing. */
export function bounds(d: Pick<VectorDiagram, "arrows" | "dashed">) {
  const points = [...d.arrows.flatMap((r) => [r.from, r.to]), ...d.dashed.flat()];
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  return {
    left: Math.min(...xs),
    right: Math.max(...xs),
    bottom: Math.min(...ys),
    top: Math.max(...ys),
  };
}

/** Drawings are 4 wide to 3 high. */
export const ASPECT = 4 / 3;

/** One scale for a whole question, big enough for its largest drawing. */
export function sharedSpan(drawings: Drawing[]): number {
  const widths = drawings.map((d) => {
    const { left, right, bottom, top } = bounds(d);
    return Math.max(right - left, (top - bottom) * ASPECT);
  });
  return Math.max(...widths) * 1.25;
}

/** True if a drawing is a correct sum of a and b, by either method. */
export function addsUp(d: VectorDiagram, a: Vec, b: Vec): boolean {
  const arrow = (kind: Arrow["kind"]) => d.arrows.find((r) => r.kind === kind)!;
  const [A, B, R] = [arrow("a"), arrow("b"), arrow("resultant")];
  const moved = same(minus(A.to, A.from), a) && same(minus(B.to, B.from), b);
  const sum = same(minus(R.to, R.from), add(a, b));
  const starts =
    (same(A.from, B.from) && same(R.from, A.from)) ||
    (same(A.to, B.from) && same(R.from, A.from)) ||
    (same(B.to, A.from) && same(R.from, B.from));
  return moved && sum && starts;
}
