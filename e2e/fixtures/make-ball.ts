/**
 * Generate the synthetic camera feeds the Playwright clickthroughs use.
 *
 *   e2e/fixtures/out/ball.y4m   a yellow ball on a parabola, 640x360, 30 fps, 6 s
 *   e2e/fixtures/out/blank.y4m  grey frames only, for the "object never seen" test
 *   e2e/fixtures/out/drop.y4m   the same ball let go from rest, 3 s, for the free-fall test
 *   e2e/fixtures/out/ball.webm  the same ball clip as VP9/WebM, for the video-tracker
 *                               clickthrough; made with Playwright's bundled ffmpeg
 *                               on macOS and the installed ffmpeg elsewhere;
 *                               skipped if ffmpeg is absent
 *
 * Geometry (pixels, screen y down):
 *   x = 80 + 80·t,   y = 300 − 240·t + 60·t²   for t in [0.5, 4.5), static before,
 *   held at the end afterwards. Ball diameter 36 px. If the test enters a
 *   diameter of 0.36 m, 1 px = 0.01 m, so vx = 0.8 m/s and ay = −1.2 m/s².
 *
 * Drop geometry: ball diameter 20 px standing for 0.067 m, held at y = 25 px
 *   for 1.5 s, falls 1 m at 10 m/s², then stays where it landed.
 *
 * Run with: node --experimental-strip-types e2e/fixtures/make-ball.ts
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

const W = 640;
const H = 360;
const FPS = 30;
const SECONDS = 6;
const R = 18;
const OUT = path.resolve(import.meta.dirname, "out");

const GREY = [120, 120, 120] as const;
const YELLOW = [250, 200, 20] as const;

type Rgb = readonly [number, number, number];

/** BT.601 limited-range conversion, as y4m players expect. */
function yuv([r, g, b]: Rgb): [number, number, number] {
  const y = 16 + (65.738 * r + 129.057 * g + 25.064 * b) / 256;
  const u = 128 + (-37.945 * r - 74.494 * g + 112.439 * b) / 256;
  const v = 128 + (112.439 * r - 94.154 * g - 18.285 * b) / 256;
  return [Math.round(y), Math.round(u), Math.round(v)];
}

function ballAt(t: number): [number, number] {
  const tt = Math.min(Math.max(t - 0.5, 0), 4);
  return [80 + 80 * tt, 300 - 240 * tt + 60 * tt * tt];
}

const DROP_R = 10;
const DROP_PX_PER_M = (2 * DROP_R) / 0.067;

function dropAt(t: number): [number, number] {
  const tt = Math.max(t - 1.5, 0);
  return [320, 25 + DROP_PX_PER_M * Math.min(0.5 * 10 * tt * tt, 1)];
}

function frame(cx: number | null, cy: number | null, r = R): Buffer {
  const yPlane = Buffer.alloc(W * H);
  const uPlane = Buffer.alloc((W / 2) * (H / 2));
  const vPlane = Buffer.alloc((W / 2) * (H / 2));
  const [gy, gu, gv] = yuv(GREY);
  const [by, bu, bv] = yuv(YELLOW);
  yPlane.fill(gy);
  uPlane.fill(gu);
  vPlane.fill(gv);
  if (cx !== null && cy !== null) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) {
          yPlane[y * W + x] = by;
          const ci = (y >> 1) * (W / 2) + (x >> 1);
          uPlane[ci] = bu;
          vPlane[ci] = bv;
        }
      }
    }
  }
  return Buffer.concat([Buffer.from("FRAME\n"), yPlane, uPlane, vPlane]);
}

function writeY4m(file: string, seconds: number, frameAt: (t: number) => Buffer) {
  const header = Buffer.from(`YUV4MPEG2 W${W} H${H} F${FPS}:1 Ip A1:1 C420jpeg\n`);
  const frames: Buffer[] = [header];
  for (let i = 0; i < FPS * seconds; i++) frames.push(frameAt(i / FPS));
  writeFileSync(file, Buffer.concat(frames));
}

/** On Linux, Playwright's own ffmpeg has no VP9 encoder, so use the installed one. */
function systemFfmpeg(): string | null {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return "ffmpeg";
  } catch {
    return null;
  }
}

function findFfmpeg(): string | null {
  const cache = path.join(homedir(), "Library/Caches/ms-playwright");
  if (!existsSync(cache)) return systemFfmpeg();
  const dirs = readdirSync(cache).filter((d) => d.startsWith("ffmpeg-")).sort();
  for (const d of dirs.reverse()) {
    const bins = readdirSync(path.join(cache, d)).filter((f) => f.startsWith("ffmpeg"));
    if (bins.length) return path.join(cache, d, bins[0]);
  }
  return null;
}

mkdirSync(OUT, { recursive: true });
writeY4m(path.join(OUT, "ball.y4m"), SECONDS, (t) => frame(...ballAt(t)));
writeY4m(path.join(OUT, "blank.y4m"), SECONDS, () => frame(null, null));
writeY4m(path.join(OUT, "drop.y4m"), 3, (t) => frame(...dropAt(t), DROP_R));
console.log("wrote ball.y4m, blank.y4m and drop.y4m");

/**
 * Playwright's ffmpeg is a minimal build: its only video input is an MJPEG
 * image pipe and its only encoder is VP9/WebM. Python's Pillow writes the
 * JPEG frames; ffmpeg turns them into ball.webm. Either missing → skipped.
 */
const PY = `
import sys
from PIL import Image, ImageDraw
W,H,FPS,SEC,R=${W},${H},${FPS},${SECONDS},${R}
out=open(sys.argv[1],'wb')
for i in range(FPS*SEC):
    t=min(max(i/FPS-0.5,0),4)
    cx=80+80*t; cy=300-240*t+60*t*t
    im=Image.new('RGB',(W,H),(${GREY.join(",")}))
    ImageDraw.Draw(im).ellipse([cx-R,cy-R,cx+R,cy+R],fill=(${YELLOW.join(",")}))
    im.save(out,'JPEG',quality=95)
`;

const ffmpeg = findFfmpeg();
const mjpeg = path.join(OUT, "ball.mjpeg");
try {
  execFileSync("python3", ["-c", PY, mjpeg], { stdio: "inherit" });
} catch {
  console.warn("python3 with Pillow not available; ball.webm skipped");
  process.exit(0);
}
if (ffmpeg) {
  execFileSync(
    ffmpeg,
    [
      "-y",
      "-loglevel",
      "error",
      "-f",
      "image2pipe",
      "-vcodec",
      "mjpeg",
      "-framerate",
      String(FPS),
      "-i",
      mjpeg,
      "-c:v",
      "libvpx-vp9",
      "-b:v",
      "2M",
      "-pix_fmt",
      "yuv420p",
      path.join(OUT, "ball.webm"),
    ],
    { stdio: "inherit" },
  );
  console.log("wrote ball.webm");
} else {
  console.warn("Playwright ffmpeg not found; ball.webm skipped");
}
