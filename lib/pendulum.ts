/**
 * Pendulum timing: taps → period, and (length, period) runs → g.
 *
 * The student taps once per complete swing. Fitting a straight line to tap
 * time against swing number uses every tap, so one late tap matters far less
 * than it would with a stopwatch, where only the first and last press count.
 */
import { fitLinear, type Pt } from "./fit";

/** Taps closer together than this (s) are one tap that bounced. */
export const MIN_TAP_GAP = 0.3;
/** Fewest swings that make a run worth keeping. */
export const MIN_SWINGS = 5;
/** Longest length accepted, m. Catches a length typed in centimetres. */
export const MAX_LENGTH = 5;
/** Tap scatter above this fraction of the period means the run is suspect. */
const MAX_SCATTER = 0.1;

export type Timing = {
  /** Period, s: gradient of tap time against swing number. */
  period: number;
  /** Complete swings between the first and last tap. */
  swings: number;
  /** Swings with no tap, worked out from gaps of about 2, 3… periods. */
  missed: number;
  /** RMS distance of the taps from the fitted line, s. */
  scatter: number;
};

export type Run = Timing & { id: number; length: number };

/** Add a tap at time t (s), or return the same array if it is a bounce. */
export function addTap(taps: number[], t: number): number[] {
  if (taps.length > 0 && t - taps[taps.length - 1] < MIN_TAP_GAP) return taps;
  return [...taps, t];
}

/** Period from tap times in seconds. Needs at least two taps. */
export function timeSwings(taps: number[]): Timing | null {
  if (taps.length < 2) return null;
  const gaps = taps.slice(1).map((t, i) => t - taps[i]);
  // Lower median: a gap left by a missed tap is long, never short.
  const typical = [...gaps].sort((a, b) => a - b)[(gaps.length - 1) >> 1];
  if (!(typical > 0)) return null;

  let n = 0;
  const pts: Pt[] = [{ t: 0, s: 0 }];
  gaps.forEach((gap, i) => {
    n += Math.max(1, Math.round(gap / typical));
    pts.push({ t: n, s: taps[i + 1] - taps[0] });
  });
  const line = fitLinear(pts);
  if (!line) return null;

  const ss = pts.reduce((acc, p) => acc + (p.s - line.c - line.m * p.t) ** 2, 0);
  return {
    period: line.m,
    swings: n,
    missed: n - gaps.length,
    scatter: Math.sqrt(ss / pts.length),
  };
}

/** The length in metres, or null if the text is not a sensible length. */
export function parseLength(text: string): number | null {
  const v = Number(text);
  return text.trim() !== "" && v > 0 && v <= MAX_LENGTH ? v : null;
}

/** A plain-language warning about a run that looks wrong, or null. */
export function checkRun(run: Run): string | null {
  // Deliberately wide: it is there to catch a slip, not to mark the answer.
  const g = (4 * Math.PI ** 2 * run.length) / run.period ** 2;
  if (g > 20 || g < 5) {
    return "This period does not fit this length. Check the length is in metres, and that you tapped once per complete swing, not on every pass.";
  }
  if (run.scatter > MAX_SCATTER * run.period) {
    return "The taps were uneven. Delete this run and time it again.";
  }
  return null;
}

export type GFit = {
  /** Gradient of T² against length, s² m⁻¹. */
  gradient: number;
  /** T² at zero length, s². Not zero when the length has a constant error. */
  intercept: number;
  r2: number;
  /** 4π² / gradient, m s⁻²; null when the gradient is not positive. */
  g: number | null;
};

/** How many different lengths there are, to the nearest millimetre. */
export function distinctLengths(runs: Run[]): number {
  return new Set(runs.map((r) => Math.round(r.length * 1000))).size;
}

/** Straight line through T² against length. Needs two different lengths. */
export function fitG(runs: Run[]): GFit | null {
  if (distinctLengths(runs) < 2) return null;
  const line = fitLinear(runs.map((r) => ({ t: r.length, s: r.period ** 2 })));
  if (!line) return null;
  return {
    gradient: line.m,
    intercept: line.c,
    r2: line.r2,
    g: line.m > 0 ? (4 * Math.PI ** 2) / line.m : null,
  };
}

/** Read back runs saved earlier in this tab, ignoring anything malformed. */
export function parseRuns(json: string | null): Run[] {
  try {
    const value: unknown = JSON.parse(json ?? "[]");
    if (!Array.isArray(value)) return [];
    const keys = ["id", "length", "period", "swings", "missed", "scatter"] as const;
    return value.filter(
      (r): r is Run =>
        !!r && keys.every((k) => Number.isFinite(r[k])) && r.length > 0 && r.period > 0,
    );
  } catch {
    return [];
  }
}
