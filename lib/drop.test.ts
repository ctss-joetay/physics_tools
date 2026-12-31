/**
 * A one-metre drop, drawn frame by frame and put through the same steps as
 * the live tracker: find the ball, record it, scale the run, differentiate.
 *
 * Free fall once read about twice g because the search window cut the fast
 * ball in half, which kinks the recorded positions. These tests fail if that
 * comes back.
 */
import { describe, expect, it } from "vitest";
import { DEFAULT_TARGET, trackBlob, type Blob } from "./colour";
import { fitQuadratic } from "./fit";
import { finaliseRun, type RawSample } from "./live";
import { derive } from "./motion";

const W = 320;
const H = 180;
const G = 9.81;
const FPS = 30;
const PX_PER_M = 150;
const DIAMETER = 0.067;
const START_Y = 12;
const REST = 0.5;

const fallen = (t: number) => (t <= 0 ? 0 : 0.5 * G * t * t);

/** One camera frame: a yellow disc with soft (3×3 sampled) edges on grey. */
function drawBall(cx: number, cy: number): ImageData {
  const r = (DIAMETER * PX_PER_M) / 2;
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let hit = 0;
      if (Math.abs(x - cx) < r + 2 && Math.abs(y - cy) < r + 2) {
        for (const dy of [-1 / 3, 0, 1 / 3]) {
          for (const dx of [-1 / 3, 0, 1 / 3]) {
            if ((x + dx - cx) ** 2 + (y + dy - cy) ** 2 <= r * r) hit++;
          }
        }
      }
      const a = hit / 9;
      const i = (y * W + x) * 4;
      data[i] = 120 + (250 - 120) * a;
      data[i + 1] = 120 + (200 - 120) * a;
      data[i + 2] = 120 + (20 - 120) * a;
      data[i + 3] = 255;
    }
  }
  return { width: W, height: H, data, colorSpace: "srgb" } as ImageData;
}

/** `phase` is how far through a frame the ball is let go (0–1). */
function recordDrop(phase: number) {
  const raw: RawSample[] = [];
  const errors: number[] = [];
  let prev: Blob | null = null;
  for (let i = 0; ; i++) {
    const t = (i + phase) / FPS - REST;
    if (fallen(t) > 1) break;
    const cy = START_Y + fallen(t) * PX_PER_M;
    const found: Blob | null = trackBlob(drawBall(160, cy), DEFAULT_TARGET, prev);
    if (!found) throw new Error(`ball lost at t = ${t}`);
    prev = found;
    errors.push(Math.abs(found.cy - cy));
    raw.push({ t, px: found.cx / W, py: found.cy / H, diameter: found.diameter });
  }
  const { data } = finaliseRun(raw, String(DIAMETER), W, H)!;
  const t0 = raw[0].t;
  const d = derive(data, "local-fit");
  return {
    maxError: Math.max(...errors),
    fitted: fitQuadratic(d.yPts.filter((p) => p.t + t0 >= 0))!.a,
    peak: Math.min(...d.ayPts.map((p) => p.s)),
  };
}

describe("a one-metre drop through the live tracker's steps", () => {
  it.each([0, 0.2, 0.4, 0.6, 0.8])("reads close to g, let go %s of a frame in", (phase) => {
    const { maxError, fitted, peak } = recordDrop(phase);
    // Every recorded position is the ball's true centre.
    expect(maxError).toBeLessThan(0.5);
    expect(fitted).toBeLessThan(-0.9 * G);
    expect(fitted).toBeGreaterThan(-1.1 * G);
    // No spike anywhere on the acceleration graph (it used to reach 2 g).
    expect(peak).toBeGreaterThan(-1.15 * G);
  });
});
