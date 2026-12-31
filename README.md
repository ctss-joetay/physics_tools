# Physics Tools

Browser-based instruments for physics practical work, built to run on a class
set of iPads. No app install, no student logins — every measurement is taken
and analysed on the device, and nothing is uploaded.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Deployed on
Vercel.

## Tools

| Tool | Status | What it does |
|---|---|---|
| Kinematics video tracker | Ready | Frame-by-frame tap tracking of a filmed motion → stacked s–t, v–t, speed and acceleration graphs, CSV export |
| Definition revision | Ready | Flashcards of syllabus definitions (K323, K326, K223) by chapter. Terms are in `lib/definitions.ts` |
| Live motion tracker | Ready | Camera follows a yellow/orange ball by itself, graphs draw live; same analysis on Stop. Carts, pendulums, rolling balls |
| Sound timing gates | Planned, hidden | Microphone as a pair of timing gates — free-fall `g`, speed of sound |
| Waves & frequency | Planned, hidden | Live FFT from the microphone |

Hidden tools have no card on the home page. To bring one back, delete its
`hidden: true` line in `app/page.tsx`.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To try it on an iPad on the same Wi-Fi, run `npm run dev -- -H 0.0.0.0` and
visit `http://<your-mac-ip>:3000`. Note that camera and motion sensors need a
**secure context**, so most sensor features will only work over HTTPS — use a
Vercel preview deployment for real device testing rather than plain HTTP.

## Deploying

Push to GitHub, then import the repository at
[vercel.com/new](https://vercel.com/new). Vercel detects Next.js and needs no
configuration. Every push to `main` redeploys; every pull request gets its own
preview URL, which is the easiest way to test on a real iPad over HTTPS.

## iPad browser notes

These constraints shaped the design and are worth knowing before adding tools:

- **The Generic Sensor API does not exist in Safari on iOS.** `new Accelerometer()`
  and `new Gyroscope()` are undefined in every version to date. Use the legacy
  `DeviceMotionEvent` / `DeviceOrientationEvent` instead.
- **Motion sensors need permission from a user gesture.** `DeviceMotionEvent.requestPermission()`
  must be called from inside a real tap handler, over HTTPS. Always feature-detect
  it first — it does not exist on Android or desktop, where no permission is needed.
- **Prefer a normal Safari tab to a home-screen PWA.** Standalone-mode PWAs on iOS
  have a history of re-prompting for camera and microphone permission on every
  launch, which is painful with a class of 30.
- **Video comes from the native camera, not `MediaRecorder`.** The tracker uses a
  file input with `capture`, which opens the iPad's own camera app. That gives
  access to 120/240 fps slow motion and avoids Safari's patchy `MediaRecorder`
  codec support.

## Using the tracker on an iPad

- **Pinch with two fingers to zoom, slide both to pan.** One finger is always a
  tap; a second finger cancels any pending tap, so zooming never drops a stray
  data point. Tap accuracy is unaffected by zoom — positions are read through
  the zoomed element's own bounding box, so a point tapped at 5x lands on
  exactly the same video pixel as at 1x.
- **The frame rate is detected automatically** from the frames the browser
  presents (`requestVideoFrameCallback`, Safari 15.4+). Override it by hand if
  detection fails, or press Detect to retry.
- **Enter a mass to unlock the energy graphs** — KE, GPE and the sum of
  the two against time, plus the same three columns in the table and exports. `g`
  is fixed at 10 m s⁻².
- **Copy table data** puts the whole table on the clipboard tab-separated, so a
  paste into Google Sheets lands in individual cells with headings, no import
  dialog. Export CSV is there for a file.

## Using the live tracker on an iPad

- **Prop the iPad up so it cannot move**, side-on to the motion, in even light.
  Use a bright yellow or orange ball; a tennis ball works well. The tracker
  looks for saturated, bright pixels near that hue, so dull, dark or beige
  objects are ignored by design.
- **The step banner always says what to do next.** Start camera → allow
  access → wait for the ring to lock on → Start → Stop. Recording stops by
  itself after 60 s.
- **Set up before you start.** Once the camera is on, the settings and the
  Start button sit in a rail over the left of the camera view (under it on
  phones); "Hide" folds it away if it covers the ball. Mass is tucked
  under "Force & energy (optional)" and can also be entered after Stop.
- **Press "Select colour to track", then tap the object in the camera view**
  if the ring will not lock on, or to track a differently coloured object.
  Press it again to choose another colour. Taps do nothing until the button
  is pressed. The circle above it only shows the current target, which starts
  as yellow/orange.
- **The settings cog holds colour sensitivity and smoothing.** It starts closed
  for every new run, to keep Start close to the video.
  Colour detection sensitivity runs from strict (only colours very close to
  the object) to loose (nearby shades too); Smoothing steadies the
  trail drawn on screen (a One Euro filter). The graphs and table use
  the unsmoothed position: the filter lags a sudden move and then catches
  up, which would read as extra acceleration.
- **Scale comes from the ball's own diameter.** Enter it in metres. Leave the
  field blank to work in arbitrary units, where 1 a.u. is one ball diameter;
  the graphs, table and CSV are labelled `a.u.`, and the force and energy
  graphs are hidden because they need metres.
- **The camera runs at about 30 fps** (occasionally 60), which is fine for
  carts, pendulums and rolling or bouncing balls. A one-metre free fall gives
  only ~13 frames, so use the video tracker with 240 fps slow motion for fast
  motion.
- **Camera access needs HTTPS** and a user tap, so test on a Vercel preview.
  iPadOS asks for permission once per site in a normal Safari tab.

## Graphs, force and energy (both trackers)

- Graphs are stacked full-width on one linked time axis: displacement,
  velocity, speed and acceleration, then, when a mass is entered, net force
  (`F = ma`, x and y) and the energy stores (kinetic, gravitational potential
  and the sum of the two, overlaid on one axis). Everything except force and energy works
  without a mass.
- **Pinch with two fingers** on a graph to zoom (a sideways pinch stretches
  time only; up-and-down stretches values only), **drag** to scroll when
  zoomed, **double-tap** or press Reset zoom to go back. On a trackpad, pinch
  zooms and a two-finger sideways scroll pans. Zooming or scrolling time on
  one graph moves all of them, so they stay aligned for comparison.
- Leaving the video tracker's known length blank also switches it to
  arbitrary units (1 a.u. = the calibration line).

## How the tracker computes its numbers

- Time is read from `video.currentTime` at the moment of each tap, so the chosen
  frame rate only controls how far each step jumps — it never enters the timings.
  A slow-motion factor divides the playback clock back down to real time.
- Tap positions are stored in normalised (0–1) video coordinates, so rotating the
  iPad or resizing the window cannot corrupt collected data.
- Scale comes from a two-tap calibration line of known length; screen `y` is
  flipped so that upward is positive.
- **Video tracker:** velocity is the central difference of the positions, and
  acceleration the central difference of the velocity, with one-sided
  differences at the ends.
- **Live tracker:** velocity and acceleration at each point come from a
  parabola fitted to nine points, four either side (a Savitzky–Golay filter).
  Differencing twice turns a 1 mm detection error into about 2 m s⁻² at
  60 fps; the fit shares it out. Constant acceleration comes through exactly.
  Next to a sudden change, such as a landing, the nine points are taken from
  one side of it, so the speed just before comes from the fall alone. The
  impact itself lasts less than a frame, so the acceleration graph steps from
  one value to the next instead of showing the spike of the contact force.
  Two changes fewer than nine points apart still blur together, and the first
  and last four points of a run share the acceleration of the nearest
  complete fit. Displacement stays as measured. The fit does not reach across
  a gap of more than 0.2 s where the object was lost.
- Potential energy uses a fixed `g` of 10 m s⁻² in both trackers (`G` in
  `lib/motion.ts`). It never affects the measured acceleration.
- KE uses the full speed (both components); GPE is measured from the
  lowest position in the recording, so no energy is ever negative; the
  displacement graph keeps its own origin. The sum of the two
  stores is the useful teaching line — flat means KE and GPE are trading cleanly.
- Each mark's timestamp is captured into a local before the state update, not
  read inside the updater. React runs updaters during the render pass, by which
  point the auto-advance has already moved the video on — reading the clock
  there stamps every point with the next frame's time.
- Net force is mass times the acceleration on the graph.
- The live tracker scans each camera frame at 320 px wide, takes the centroid
  of pixels matching the target hue, records it unsmoothed, and fixes one
  scale for the whole run from the median blob diameter so a single flickery
  frame cannot bend the data. Once locked on it searches a window around the
  last position, and moves that window onto the object until all of it is
  inside: a fast object cut off by the window edge would be recorded in the
  wrong place, which shows up as a false spike in the acceleration. The One
  Euro filter only steadies the trail drawn on screen. Time comes from the camera frame clock
  (`requestVideoFrameCallback`), with `requestAnimationFrame` as a fallback.

## Project structure

```
app/
  layout.tsx          site shell and nav
  page.tsx            tool index
  kinematics/page.tsx tracker route
  live/page.tsx       live tracker route
components/
  VideoTracker.tsx    the video tracker (client component)
  LiveTracker.tsx     camera, frame loop and live UI
  MotionAnalysis.tsx  shared graphs, table and export
  StepBanner.tsx      the "what to do next" banner
  Chart.tsx           dependency-free SVG chart with hover readout, zoom and scroll
lib/
  fit.ts              least-squares fits, central-difference and local-fit derivatives
  motion.ts           samples → velocity, speed, acceleration; unit labels
  colour.ts           colour-blob detection and frame-to-frame tracking on ImageData
  filter.ts           One Euro filter
  live.ts             live-run scale and finalisation
  view.ts             axis zoom/scroll range maths
  fps.ts              frame-rate detection via requestVideoFrameCallback
  csv.ts              CSV/TSV building, clipboard copy, download
e2e/                  Playwright clickthroughs and synthetic video fixtures
```

## Quick recall quizzes

The Quick recall tab holds multiple-choice quizzes, with an explanation for
every wrong option. To add one:

1. Copy a file in `lib/quizzes/`, such as `prefixes.ts`, and change its `slug`,
   `title`, `blurb` and `questions`. Each question has one answer, three wrong
   options that each say `why` they are wrong, and an `approach`. Text can hold
   LaTeX between `$…$`, or `$$…$$` for an equation on its own line.
   Options can also be drawings, as in `vector-addition.ts`.
2. Add the quiz to the list in `lib/quizzes/index.ts`. It then appears on the
   tab, at `/quick-recall/<slug>`.
3. Run `npm test`. It checks that the LaTeX compiles and that no explanation
   gives the answer away. For conversions written with `conversionQuestion`, it
   also works out the answer and checks that only the marked option is right.

## Testing

```bash
npm test              # Vitest unit tests for the pure lib/ modules
npm run e2e:fixtures  # build the synthetic ball videos (needs python3 + Pillow; on Linux, ffmpeg too)
npm run e2e           # Playwright clickthroughs in Chromium with a fake camera
```

The end-to-end tests drive Chromium with `--use-file-for-fake-video-capture`
pointed at a generated Y4M clip of a yellow ball on a parabola, so the live
tracker is exercised exactly as a student would use it: camera on, ring locks,
Start, Stop, graphs, zoom, scroll, export. A second clip of a ball let go from
rest checks that a drop reads close to `g`. The video-tracker clickthrough uses
the same clip as VP9/WebM; it is skipped if the fixture is missing.

GitHub Actions runs the build, the unit tests and the browser tests on every
pull request and every push to `main` (`.github/workflows/tests.yml`).

Every tool page is a client component, because `navigator.mediaDevices` and the
sensor APIs do not exist during server rendering.
