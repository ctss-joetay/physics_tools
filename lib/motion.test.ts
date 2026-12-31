import { describe, expect, it } from "vitest";
import {
  csvHeaders,
  derive,
  energies,
  scaleFromCalibration,
  unitLabels,
  type Sample,
} from "./motion";

/** Constant-acceleration synthetic run: x = 2t, y = 5t − 5t². */
const run: Sample[] = Array.from({ length: 31 }, (_, i) => {
  const t = i / 30;
  return { t, x: 2 * t, y: 5 * t - 5 * t * t };
});

describe("derive", () => {
  it("recovers the velocities", () => {
    const d = derive(run);
    expect(d.vxPts[15].s).toBeCloseTo(2, 3);
    // vy = 5 − 10t at t = 0.5
    expect(d.vyPts[15].s).toBeCloseTo(5 - 10 * 0.5, 2);
  });

  it("recovers the acceleration from the velocity", () => {
    const d = derive(run);
    expect(d.axPts[15].s).toBeCloseTo(0, 3);
    expect(d.ayPts[15].s).toBeCloseTo(-10, 1);
  });

  it("speed is the magnitude of velocity", () => {
    const d = derive(run);
    const i = 10;
    expect(d.speedPts[i].s).toBeCloseTo(
      Math.hypot(d.vxPts[i].s, d.vyPts[i].s),
      9,
    );
    expect(d.speedPts[i].t).toBe(d.vxPts[i].t);
  });

  it("arrays line up in length", () => {
    const d = derive(run);
    expect(d.vxPts.length).toBe(run.length);
    expect(d.speedPts.length).toBe(run.length);
    expect(d.axPts.length).toBe(run.length);
  });

  it("returns empty arrays for fewer than two samples", () => {
    const d = derive([{ t: 0, x: 0, y: 0 }]);
    expect(d.vxPts).toEqual([]);
    expect(d.axPts).toEqual([]);
  });
});

describe("derive with the local fit", () => {
  it("recovers constant acceleration at every point, ends included", () => {
    const d = derive(run, "local-fit");
    expect(d.vyPts.length).toBe(run.length);
    run.forEach((p, i) => {
      expect(d.ayPts[i].t).toBe(p.t);
      expect(d.vyPts[i].s).toBeCloseTo(5 - 10 * p.t, 6);
      expect(d.ayPts[i].s).toBeCloseTo(-10, 6);
      expect(d.axPts[i].s).toBeCloseTo(0, 6);
    });
  });

  it("scatters far less than differencing twice when positions are 1 mm out", () => {
    // 60 fps, with a repeatable error of up to 1.7 mm (about 1 mm rms).
    const noisy = Array.from({ length: 200 }, (_, i) => {
      const t = i / 60;
      const err = 0.0034 * (((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 - 0.5);
      return { t, x: 0, y: -5 * t * t + err };
    });
    const rms = (m: "difference" | "local-fit") => {
      const a = derive(noisy, m).ayPts.slice(4, -4);
      return Math.sqrt(a.reduce((sum, p) => sum + (p.s + 10) ** 2, 0) / a.length);
    };
    expect(rms("difference")).toBeGreaterThan(1.5);
    expect(rms("local-fit")).toBeLessThan(0.7);
  });
});

describe("energies", () => {
  // Dropped from rest at the origin: every position after the first is negative.
  const drop: Sample[] = Array.from({ length: 31 }, (_, i) => {
    const t = i / 60;
    return { t, x: 0, y: -5 * t * t };
  });

  it("measures GPE from the lowest position, so a falling object has none below zero", () => {
    const e = energies(drop, derive(drop, "local-fit").speedPts, 2);
    expect(Math.min(...e.map((p) => p.gpe))).toBe(0);
    expect(e[30].gpe).toBe(0);
    expect(e[0].gpe).toBeCloseTo(2 * 10 * 1.25, 9); // it falls 1.25 m
    // At a = g the total is the same all the way down.
    for (const p of e) expect(p.total).toBeCloseTo(25, 6);
  });

  it("does not depend on where the origin is, and leaves the positions alone", () => {
    const moved = drop.map((s) => ({ ...s, y: s.y + 7 }));
    const before = JSON.stringify(moved);
    const a = energies(drop, derive(drop).speedPts, 2);
    const b = energies(moved, derive(moved).speedPts, 2);
    a.forEach((p, i) => expect(b[i].gpe).toBeCloseTo(p.gpe, 9));
    expect(JSON.stringify(moved)).toBe(before);
  });
});

describe("unitLabels", () => {
  it("formats metres and arbitrary units", () => {
    expect(unitLabels("m")).toEqual({ s: "m", v: "m s⁻¹", a: "m s⁻²" });
    expect(unitLabels("a.u.")).toEqual({
      s: "a.u.",
      v: "a.u. s⁻¹",
      a: "a.u. s⁻²",
    });
  });
});

describe("csvHeaders", () => {
  it("lists kinematic columns, with force and energy only when a mass is given", () => {
    expect(csvHeaders("m", false)).toEqual([
      "t / s",
      "x / m",
      "y / m",
      "vx / m s^-1",
      "vy / m s^-1",
      "speed / m s^-1",
      "ax / m s^-2",
      "ay / m s^-2",
    ]);
    expect(csvHeaders("m", true).slice(8)).toEqual([
      "Fx / N",
      "Fy / N",
      "KE / J",
      "GPE / J",
      "Sum of kinetic and gravitational stores / J",
    ]);
    expect(csvHeaders("a.u.", false)[1]).toBe("x / a.u.");
  });
});

describe("scaleFromCalibration", () => {
  it("gives metres per pixel for a real length", () => {
    expect(scaleFromCalibration(200, "2")).toEqual({ mPerPx: 0.01, unit: "m" });
  });

  it("falls back to arbitrary units when the length is blank or non-positive", () => {
    expect(scaleFromCalibration(200, "")).toEqual({ mPerPx: 1 / 200, unit: "a.u." });
    expect(scaleFromCalibration(200, "0")).toEqual({ mPerPx: 1 / 200, unit: "a.u." });
    expect(scaleFromCalibration(200, "-3")).toEqual({ mPerPx: 1 / 200, unit: "a.u." });
    expect(scaleFromCalibration(200, "abc")).toEqual({ mPerPx: 1 / 200, unit: "a.u." });
  });

  it("returns null when the two taps coincide", () => {
    expect(scaleFromCalibration(0.5, "1")).toBeNull();
  });
});
