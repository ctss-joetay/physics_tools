import { describe, expect, it } from "vitest";
import {
  addTap,
  checkRun,
  distinctLengths,
  fitG,
  parseLength,
  parseRuns,
  timeSwings,
  type Run,
} from "./pendulum";

const taps = (period: number, swings: number, start = 100) =>
  Array.from({ length: swings + 1 }, (_, i) => start + i * period);

const periodFor = (length: number, g = 9.81) => 2 * Math.PI * Math.sqrt(length / g);

const run = (length: number, period = periodFor(length), id = 1): Run => ({
  id,
  length,
  period,
  swings: 20,
  missed: 0,
  scatter: 0.02,
});

describe("addTap", () => {
  it("ignores a bounce but keeps the next real tap", () => {
    const one = addTap([], 1);
    expect(addTap(one, 1.1)).toBe(one);
    expect(addTap(one, 1.7)).toEqual([1, 1.7]);
  });
});

describe("timeSwings", () => {
  it("needs two taps", () => {
    expect(timeSwings([])).toBeNull();
    expect(timeSwings([3])).toBeNull();
  });

  it("recovers the period from perfect taps", () => {
    const r = timeSwings(taps(1.42, 20))!;
    expect(r.period).toBeCloseTo(1.42, 9);
    expect(r.swings).toBe(20);
    expect(r.missed).toBe(0);
    expect(r.scatter).toBeCloseTo(0, 9);
  });

  it("allows for missed taps, including the second one", () => {
    for (const gone of [[1], [7], [4, 5], [3, 12]]) {
      const t = taps(1.42, 20).filter((_, i) => !gone.includes(i));
      const r = timeSwings(t)!;
      expect(r.period).toBeCloseTo(1.42, 9);
      expect(r.swings).toBe(20);
      expect(r.missed).toBe(gone.length);
    }
  });

  it("is less upset by a late last tap than first-to-last timing", () => {
    const t = taps(1.42, 20);
    t[20] += 0.2;
    const stopwatchError = 0.2 / 20;
    expect(Math.abs(timeSwings(t)!.period - 1.42)).toBeLessThan(stopwatchError / 2);
  });
});

describe("parseLength", () => {
  it("accepts metres and rejects blanks, centimetres and nonsense", () => {
    expect(parseLength("0.5")).toBe(0.5);
    for (const bad of ["", " ", "0", "-1", "50", "abc"]) expect(parseLength(bad)).toBeNull();
  });
});

describe("checkRun", () => {
  it("passes an ordinary run", () => {
    expect(checkRun(run(0.5))).toBeNull();
  });

  it("catches tapping on every pass, and on every other swing", () => {
    expect(checkRun(run(0.5, periodFor(0.5) / 2))).toContain("once per complete swing");
    expect(checkRun(run(0.5, periodFor(0.5) * 2))).toContain("once per complete swing");
  });

  it("catches one extra tap part-way through", () => {
    const T = periodFor(0.5);
    const t = taps(T, 19);
    t.splice(10, 0, t[9] + T / 2);
    expect(checkRun({ ...timeSwings(t)!, id: 1, length: 0.5 })).toContain("uneven");
  });
});

describe("fitG", () => {
  it("needs two different lengths", () => {
    expect(fitG([])).toBeNull();
    expect(fitG([run(0.5), run(0.5, 1.43, 2)])).toBeNull();
    expect(distinctLengths([run(0.5), run(0.5), run(0.6)])).toBe(2);
  });

  it("recovers g from ideal periods", () => {
    const f = fitG([0.2, 0.4, 0.6, 0.8, 1].map((l) => run(l)))!;
    expect(f.g).toBeCloseTo(9.81, 6);
    expect(f.intercept).toBeCloseTo(0, 9);
    expect(f.r2).toBeCloseTo(1, 9);
  });

  it("still recovers g when every length misses the bob's radius", () => {
    const f = fitG([0.2, 0.4, 0.6, 0.8].map((l) => run(l, periodFor(l + 0.01))))!;
    expect(f.g).toBeCloseTo(9.81, 6);
    expect(f.intercept).toBeGreaterThan(0);
  });

  it("gives no g when T² falls with length", () => {
    expect(fitG([run(0.3, 2), run(0.6, 1)])!.g).toBeNull();
  });
});

describe("parseRuns", () => {
  it("round-trips runs and drops anything malformed", () => {
    const runs = [run(0.5)];
    expect(parseRuns(JSON.stringify(runs))).toEqual(runs);
    expect(parseRuns(JSON.stringify([...runs, null, 3, { length: 1 }]))).toEqual(runs);
    expect(parseRuns(null)).toEqual([]);
    expect(parseRuns("{oops")).toEqual([]);
    expect(parseRuns("{}")).toEqual([]);
  });
});
