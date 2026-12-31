import {
  ASPECT,
  bounds,
  type Arrow,
  type Vec,
  type VectorDiagram,
} from "@/lib/quizzes/vectors";

const COLOUR: Record<Arrow["kind"], string> = {
  a: "var(--series-1)",
  b: "var(--series-2)",
  resultant: "var(--text-primary)",
};

/** Vectors to a shared scale. The resultant has a double arrowhead. */
export default function VectorDrawing({
  diagram,
  className,
}: {
  diagram: VectorDiagram;
  className?: string;
}) {
  const { span } = diagram;
  const { left, right, bottom, top } = bounds(diagram);
  const height = span / ASPECT;
  // SVG's y points down, so every y is negated.
  const x0 = (left + right) / 2 - span / 2;
  const y0 = -(bottom + top) / 2 - height / 2;
  const stroke = span * 0.016;
  const head = span * 0.065;

  return (
    <svg
      role="img"
      aria-label={diagram.alt}
      viewBox={`${x0} ${y0} ${span} ${height}`}
      className={className}
    >
      {diagram.dashed.map(([p, q], i) => (
        <line
          key={i}
          x1={p[0]}
          y1={-p[1]}
          x2={q[0]}
          y2={-q[1]}
          stroke="var(--text-muted)"
          strokeWidth={stroke * 0.7}
          strokeDasharray={`${stroke * 2.5} ${stroke * 2}`}
        />
      ))}
      {diagram.arrows.map((arrow) => (
        <ArrowShape key={arrow.kind} arrow={arrow} stroke={stroke} head={head} />
      ))}
    </svg>
  );
}

function ArrowShape({
  arrow: { from, to, kind },
  stroke,
  head,
}: {
  arrow: Arrow;
  stroke: number;
  head: number;
}) {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const ux = (to[0] - from[0]) / length;
  const uy = (to[1] - from[1]) / length;
  /** A point so far back from the tip, and so far out to the side. */
  const at = (back: number, side: number): Vec => [
    to[0] - ux * back - uy * side,
    -(to[1] - uy * back + ux * side),
  ];
  const triangle = (back: number) =>
    [at(back, 0), at(back + head, head * 0.42), at(back + head, -head * 0.42)]
      .map((p) => p.join(","))
      .join(" ");
  const [x2, y2] = at(head * 0.8, 0);

  return (
    <g fill={COLOUR[kind]} stroke="none">
      <line
        x1={from[0]}
        y1={-from[1]}
        x2={x2}
        y2={y2}
        stroke={COLOUR[kind]}
        strokeWidth={stroke}
      />
      <polygon points={triangle(0)} />
      {kind === "resultant" && <polygon points={triangle(head * 1.05)} />}
    </g>
  );
}
