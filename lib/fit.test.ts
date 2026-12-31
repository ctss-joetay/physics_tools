import { describe, expect, it } from "vitest";
import { localFit, type Pt } from "./fit";

describe("localFit", () => {
  it("copes with uneven times", () => {
    const ts = [0, 0.016, 0.034, 0.05, 0.085, 0.1, 0.117, 0.15, 0.167, 0.183, 0.2];
    const { v, a } = localFit(ts.map((t) => ({ t, s: 1 + 2 * t - 5 * t * t })));
    ts.forEach((t, i) => {
      expect(v[i].s).toBeCloseTo(2 - 10 * t, 6);
      expect(a[i].s).toBeCloseTo(-10, 4);
    });
  });

  it("keeps a sudden change within four points of where it happens", () => {
    // At rest up to point 20, then a = -10.
    const pts: Pt[] = Array.from({ length: 41 }, (_, i) => {
      const t = Math.max(i - 20, 0) / 60;
      return { t: i / 60, s: -5 * t * t };
    });
    const { a } = localFit(pts);
    expect(a[16].s).toBeCloseTo(0, 6);
    expect(a[24].s).toBeCloseTo(-10, 6);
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
