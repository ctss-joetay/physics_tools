/**
 * Shared motion maths for both trackers: turn a list of (t, x, y) samples
 * into velocities, speed and accelerations, and name the units.
 *
 * Pure and unit-agnostic. A tracker that could not establish a real scale
 * passes unit "a.u." and everything downstream labels itself accordingly.
 */

import { derivative, localFit, type Pt } from "./fit";

/**
 * Gravitational field strength used everywhere in the app, m s⁻² (N/kg). Only
 * potential energy needs it: accelerations are always measured, never assumed.
 */
export const G = 10;

export type Sample = { t: number; x: number; y: number };
export type Unit = "m" | "a.u.";

export type Derived = {
  xPts: Pt[];
  yPts: Pt[];
  vxPts: Pt[];
  vyPts: Pt[];
  /** |v|, paired by index with vxPts/vyPts. */
  speedPts: Pt[];
  axPts: Pt[];
  ayPts: Pt[];
};

/**
 * How velocity and acceleration are taken from the positions.
 * "difference": central differences, twice. For a few carefully tapped points.
 * "local-fit": a parabola through the nine nearest points. For a camera run,
 * with many points that each carry some detection error.
 */
export type GradientMethod = "difference" | "local-fit";

export function derive(
  data: Sample[],
  method: GradientMethod = "difference",
): Derived {
  const xPts = data.map((d) => ({ t: d.t, s: d.x }));
  const yPts = data.map((d) => ({ t: d.t, s: d.y }));
  let vxPts: Pt[];
  let vyPts: Pt[];
  let axPts: Pt[];
  let ayPts: Pt[];
  if (method === "local-fit") {
    ({ v: vxPts, a: axPts } = localFit(xPts));
    ({ v: vyPts, a: ayPts } = localFit(yPts));
  } else {
    vxPts = derivative(xPts);
    vyPts = derivative(yPts);
    axPts = derivative(vxPts);
    ayPts = derivative(vyPts);
  }
  const n = Math.min(vxPts.length, vyPts.length);
  const speedPts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    speedPts.push({ t: vxPts[i].t, s: Math.hypot(vxPts[i].s, vyPts[i].s) });
  }
  return {
    xPts,
    yPts,
    vxPts,
    vyPts,
    speedPts,
    axPts,
    ayPts,
  };
}

export type Energy = { t: number; ke: number; gpe: number; total: number };

/**
 * Energy stores at each point, in joules. KE uses the full speed. GPE is
 * measured from the lowest position in the run, not from the graphs' origin,
 * so that nothing that falls ends up with a negative energy. The positions
 * themselves are left alone.
 */
export function energies(data: Sample[], speedPts: Pt[], massKg: number): Energy[] {
  const lowest = data.reduce((low, s) => Math.min(low, s.y), Infinity);
  return data.map((s, i) => {
    const v = speedPts[i]?.s ?? 0;
    const ke = 0.5 * massKg * v * v;
    const gpe = massKg * G * (s.y - lowest);
    return { t: s.t, ke, gpe, total: ke + gpe };
  });
}

export function unitLabels(unit: Unit): { s: string; v: string; a: string } {
  return { s: unit, v: `${unit} s⁻¹`, a: `${unit} s⁻²` };
}

/** Plain-ASCII headings for CSV/TSV so spreadsheets never mangle them. */
export function csvHeaders(unit: Unit, energy: boolean): string[] {
  const base = [
    "t / s",
    `x / ${unit}`,
    `y / ${unit}`,
    `vx / ${unit} s^-1`,
    `vy / ${unit} s^-1`,
    `speed / ${unit} s^-1`,
    `ax / ${unit} s^-2`,
    `ay / ${unit} s^-2`,
  ];
  return energy
    ? [...base, "Fx / N", "Fy / N", "KE / J", "GPE / J", "Sum of kinetic and gravitational stores / J"]
    : base;
}

/**
 * Scale from a calibration line `pxLength` pixels long whose real length the
 * student typed as `metres`. A blank or non-positive entry means "no real
 * length known": the line itself becomes the unit.
 */
export function scaleFromCalibration(
  pxLength: number,
  metres: string,
): { mPerPx: number; unit: Unit } | null {
  if (pxLength < 1) return null; // both taps landed on the same spot
  const m = parseFloat(metres);
  if (Number.isFinite(m) && m > 0) return { mPerPx: m / pxLength, unit: "m" };
  return { mPerPx: 1 / pxLength, unit: "a.u." };
}
