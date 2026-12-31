import { describe, expect, it } from "vitest";
import { fitQuadratic, localFit, type Pt } from "./fit";

describe("localFit", () => {
  it("copes with uneven times", () => {
    const ts = [0, 0.016, 0.034, 0.05, 0.085, 0.1, 0.117, 0.15, 0.167, 0.183, 0.2];
    const { v, a } = localFit(ts.map((t) => ({ t, s: 1 + 2 * t - 5 * t * t })));
    ts.forEach((t, i) => {
      expect(v[i].s).toBeCloseTo(2 - 10 * t, 6);
      expect(a[i].s).toBeCloseTo(-10, 4);
    });
  });

  /** Repeatable position error, about 1 mm rms. */
  const jitter = (i: number) =>
    0.0034 * (((((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1) - 0.5);

  it.each([30, 60])("keeps the speed right up to a landing at %s fps", (fps) => {
    // Falls 1 m from rest at 10, then lies still.
    const land = Math.sqrt(0.2);
    const pts: Pt[] = Array.from({ length: fps }, (_, i) => {
      const t = i / fps;
      return { t, s: (t < land ? -5 * t * t : -1) + jitter(i) };
    });
    const { v } = localFit(pts);
    const last = pts.findIndex((p) => p.t >= land) - 1;
    for (let i = 0; i <= last; i++) {
      expect(Math.abs(v[i].s + 10 * pts[i].t)).toBeLessThan(0.1);
    }
    expect(Math.abs(v[last + 1].s)).toBeLessThan(0.1);
  });

  it("does not mistake ordinary jitter in a fall for a sudden change", () => {
    const pts: Pt[] = Array.from({ length: 300 }, (_, i) => ({
      t: i / 60,
      s: -5 * (i / 60) ** 2 + jitter(i),
    }));
    const { a } = localFit(pts);
    // A centred fit is the plain parabola through i-4 … i+4.
    let offCentre = 0;
    for (let i = 4; i < 296; i++) {
      const centred = fitQuadratic(
        pts.slice(i - 4, i + 5).map((p) => ({ t: p.t - pts[i].t, s: p.s })),
      )!;
      if (Math.abs(centred.a - a[i].s) > 1e-6) offCentre++;
    }
    expect(offCentre).toBeLessThanOrEqual(5);
  });

  it("does not fit across a gap where the object was lost", () => {
    // Still, then lost for a second, then still somewhere else.
    const pts: Pt[] = Array.from({ length: 24 }, (_, i) =>
      i < 12 ? { t: i / 30, s: 0 } : { t: 1 + i / 30, s: 3 },
    );
    const { v, a } = localFit(pts);
    expect(v.length).toBe(24);
    for (const p of [...v, ...a]) expect(p.s).toBeCloseTo(0, 6);
  });

  it("pairs with its input however few points there are", () => {
    expect(localFit([])).toEqual({ v: [], a: [] });
    expect(localFit([{ t: 0, s: 1 }])).toEqual({ v: [{ t: 0, s: 0 }], a: [{ t: 0, s: 0 }] });
    const two = localFit([{ t: 0, s: 0 }, { t: 0.1, s: 1 }]);
    expect(two.v.map((p) => p.s)).toEqual([expect.closeTo(10), expect.closeTo(10)]);
    expect(two.a.map((p) => p.s)).toEqual([0, 0]);
  });
});
