"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Chart from "./Chart";
import StepBanner from "./StepBanner";
import { copyText, downloadCsv, toCsv, toTsv } from "@/lib/csv";
import { sig } from "@/lib/fit";
import {
  addTap,
  checkRun,
  distinctLengths,
  fitG,
  MIN_SWINGS,
  parseLength,
  parseRuns,
  timeSwings,
  type Run,
} from "@/lib/pendulum";
import type { Range } from "@/lib/view";

type Phase = "ready" | "timing" | "done";

const SWING_CHOICES = [10, 20, 30, 50];
/** Session storage: survives a reload, gone when the tab is closed. */
const STORE_KEY = "pendulum-runs";
const HEADERS = ["run", "length / m", "swings", "T / s", "T^2 / s^2", "tap scatter / s"];

const FIELD =
  "tabular mt-1 w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 disabled:opacity-60";
const SMALL_BUTTON = "rounded-lg border border-[var(--border)] px-3 py-1.5 text-[15px]";

export default function PendulumTimer() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [length, setLength] = useState("");
  const [target, setTarget] = useState(20);
  const [taps, setTaps] = useState<number[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  // The handlers read taps from here: two fast taps can land before a render.
  const tapsRef = useRef<number[]>([]);

  const metres = parseLength(length);
  const timing = useMemo(() => timeSwings(taps), [taps]);
  const swings = timing?.swings ?? 0;
  const lengths = distinctLengths(runs);
  const fit = useMemo(() => fitG(runs), [runs]);
  const lastRun = runs[runs.length - 1];

  // Session storage does not exist during server rendering, so read it here.
  useEffect(() => {
    try {
      setRuns(parseRuns(sessionStorage.getItem(STORE_KEY)));
    } catch {
      /* storage blocked: runs just won't survive a reload */
    }
  }, []);

  const saveRuns = (next: Run[]) => {
    setRuns(next);
    setConfirmClear(false);
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(next));
    } catch {
      /* as above */
    }
  };

  const updateTaps = (next: number[]) => {
    tapsRef.current = next;
    setTaps(next);
  };

  const finish = () => {
    const result = timeSwings(tapsRef.current);
    if (!result || metres === null) return;
    const id = runs.reduce((max, r) => Math.max(max, r.id), 0) + 1;
    saveRuns([...runs, { ...result, id, length: metres }]);
    setPhase("done");
  };

  /** `ms` is the event's own timestamp, so a slow render cannot delay a tap. */
  const tap = (ms: number) => {
    if (phase === "done" || metres === null) return;
    const next = addTap(tapsRef.current, ms / 1000);
    if (next === tapsRef.current) return;
    updateTaps(next);
    setPhase("timing");
    if ((timeSwings(next)?.swings ?? 0) >= target) finish();
  };

  const newRun = () => {
    updateTaps([]);
    setPhase("ready");
  };

  const banner = (() => {
    if (phase === "timing") {
      return {
        step: "Timing",
        instruction: "Tap each time the bob passes the centre going the same way.",
        tone: "live" as const,
        hint: "Missed one? Carry on with the next, the timer allows for it.",
      };
    }
    if (phase === "done") {
      return {
        step: "Run saved",
        instruction:
          lengths < 2
            ? "Change the length, enter it below, then press New run."
            : "Scroll down for the graph and g, or change the length and press New run.",
        tone: "done" as const,
        hint: lengths < 5 ? "Aim for at least 5 different lengths." : undefined,
      };
    }
    if (metres === null) {
      return {
        step: "Step 1 of 2",
        instruction: "Measure the pendulum and enter its length in metres.",
        hint: "From the pivot to the centre of the bob.",
      };
    }
    return {
      step: "Step 2 of 2",
      instruction:
        "Let the bob swing gently, then tap the pad each time it passes the centre going the same way.",
      hint: "One tap per complete swing. The first tap starts the clock. Keep the swing under about 10°.",
    };
  })();

  // ------------------------------------------------------------ graph, table

  const xDomain = useMemo<Range>(
    () => [0, Math.max(0, ...runs.map((r) => r.length)) * 1.1 || 1],
    [runs],
  );
  const series = useMemo(() => {
    const out = [
      {
        name: "Runs",
        color: "var(--series-1)",
        draw: "points" as "points" | "line",
        points: runs.map((r) => ({ x: r.length, y: r.period ** 2 })),
      },
    ];
    if (fit) {
      // First, so the points are drawn on top of it.
      out.unshift({
        name: "Best-fit line",
        color: "var(--series-2)",
        draw: "line",
        points: xDomain.map((x) => ({ x, y: fit.intercept + fit.gradient * x })),
      });
    }
    return out;
  }, [runs, fit, xDomain]);

  const rows = runs.map((r) => [
    r.id,
    r.length.toFixed(3),
    r.swings,
    r.period.toFixed(3),
    (r.period ** 2).toFixed(3),
    r.scatter.toFixed(3),
  ]);

  const copyTable = async () => {
    const ok = await copyText(toTsv(HEADERS, rows));
    setCopied(ok);
    if (ok) setTimeout(() => setCopied(false), 2000);
  };

  const warning = phase === "done" && lastRun ? checkRun(lastRun) : null;

  // ------------------------------------------------------------ render

  return (
    <div className="space-y-6">
      <StepBanner {...banner} />

      <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[15px]">
            <span className="text-[var(--text-secondary)]">Pendulum length / m</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.001"
              min="0"
              placeholder="e.g. 0.500"
              value={length}
              disabled={phase === "timing"}
              onChange={(e) => setLength(e.target.value)}
              data-testid="length-input"
              className={FIELD}
            />
            <span
              className={`mt-1 block text-[13px] ${
                length && metres === null ? "text-[var(--critical)]" : "text-[var(--text-muted)]"
              }`}
            >
              {length && metres === null
                ? "Enter a length in metres, up to 5 (50 cm is 0.50)"
                : "Pivot to the centre of the bob"}
            </span>
          </label>
          <label className="block text-[15px]">
            <span className="text-[var(--text-secondary)]">Complete swings to time</span>
            <select
              value={target}
              disabled={phase === "timing"}
              onChange={(e) => setTarget(Number(e.target.value))}
              data-testid="target-select"
              className={FIELD}
            >
              {SWING_CHOICES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="mt-1 block text-[13px] text-[var(--text-muted)]">
              There and back is one swing. The run stops by itself.
            </span>
          </label>
        </div>

        <button
          type="button"
          disabled={phase === "done" || metres === null}
          // pointerdown, not click: click waits for the finger to lift.
          onPointerDown={(e) => tap(e.nativeEvent.timeStamp)}
          onKeyDown={(e) => {
            if (e.key !== " " && e.key !== "Enter") return;
            e.preventDefault();
            if (!e.repeat) tap(e.nativeEvent.timeStamp);
          }}
          data-testid="tap-pad"
          className="flex h-72 w-full select-none flex-col items-center justify-center gap-2 rounded-xl border-2 border-[var(--series-1)] bg-[var(--series-1)]/10 px-4 active:bg-[var(--series-1)]/30 disabled:border-[var(--border)] disabled:bg-transparent"
        >
          {phase === "done" && lastRun ? (
            <>
              <span className="tabular text-5xl font-semibold" data-testid="run-period">
                T = {lastRun.period.toFixed(3)} s
              </span>
              <span className="text-[16px] text-[var(--text-secondary)]">
                {lastRun.swings} swings at {lastRun.length.toFixed(3)} m
                {lastRun.missed > 0 &&
                  `, allowing for ${lastRun.missed} missed tap${lastRun.missed > 1 ? "s" : ""}`}
              </span>
            </>
          ) : phase === "timing" ? (
            <>
              <span className="tabular text-6xl font-semibold" data-testid="swing-count">
                {swings}
              </span>
              <span className="text-[16px] text-[var(--text-secondary)]">
                of {target} swings
              </span>
            </>
          ) : (
            <>
              <span className="text-3xl font-semibold">Tap here</span>
              <span className="text-[16px] text-[var(--text-secondary)]">
                {metres === null
                  ? "Enter the length first"
                  : `Length ${metres.toFixed(3)} m. Changed the string? Update it above.`}
              </span>
            </>
          )}
        </button>

        {phase === "timing" && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={newRun}
              data-testid="cancel-run"
              className="rounded-lg border border-[var(--border)] px-4 py-2.5 text-[16px]"
            >
              Cancel run
            </button>
            {swings >= MIN_SWINGS && (
              <button
                type="button"
                onClick={finish}
                data-testid="finish-early"
                className="rounded-lg bg-[var(--critical)] px-4 py-2.5 text-[16px] font-medium text-white"
              >
                Finish at {swings} swings
              </button>
            )}
          </div>
        )}
        {phase === "done" && (
          <button
            type="button"
            onClick={newRun}
            data-testid="new-run"
            className="rounded-lg bg-[var(--series-1)] px-4 py-2.5 text-[16px] font-medium text-white"
          >
            New run
          </button>
        )}
        {warning && (
          <p
            role="alert"
            data-testid="run-warning"
            className="rounded-lg border border-[var(--critical)]/40 p-3 text-[15px]"
          >
            {warning}
          </p>
        )}
      </div>

      {runs.length > 0 && (
        <>
          <div
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4"
            data-testid="g-result"
          >
            <h3 className="text-[16px] font-medium">g from the graph</h3>
            {fit ? (
              <>
                <p className="tabular mt-2 text-3xl font-semibold" data-testid="g-value">
                  {fit.g === null ? "—" : `${fit.g.toFixed(2)} m s⁻²`}
                </p>
                <dl className="tabular mt-3 max-w-sm space-y-1.5 text-[15px]">
                  {[
                    ["Gradient of T²–length", `${sig(fit.gradient)} s² m⁻¹`],
                    ["Intercept", `${sig(fit.intercept)} s²`],
                    // Two lengths always fit a line perfectly, so r² says nothing.
                    ...(lengths > 2 ? [["r² of the fit", sig(fit.r2, 4)]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-[var(--text-secondary)]">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[14px] text-[var(--text-muted)]">
                  T² = (4π² / g) × length, so g = 4π² ÷ gradient.
                  {lengths < 5 && ` ${lengths} lengths so far. Aim for at least 5.`}
                </p>
              </>
            ) : (
              <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
                Time the pendulum at another length to get a value for g.
              </p>
            )}
          </div>

          <Chart
            title="Period squared against length"
            xLabel="length / m"
            yLabel="T² / s²"
            unit="s²"
            xDomain={xDomain}
            series={series}
          />

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[16px] font-medium">Runs ({runs.length})</h3>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={copyTable} className={SMALL_BUTTON}>
                  {copied ? "Copied ✓" : "Copy table data"}
                </button>
                <button
                  type="button"
                  onClick={() => downloadCsv("pendulum-data.csv", toCsv(HEADERS, rows))}
                  className={SMALL_BUTTON}
                >
                  Export CSV
                </button>
                <button
                  type="button"
                  disabled={phase === "timing"}
                  onClick={() => {
                    if (!confirmClear) return setConfirmClear(true);
                    saveRuns([]);
                    newRun();
                  }}
                  data-testid="clear-runs"
                  className={`${SMALL_BUTTON} disabled:opacity-60`}
                >
                  {confirmClear ? "Tap again to clear" : "Clear all"}
                </button>
              </div>
            </div>
            <div className="relative overflow-auto">
              <table className="tabular w-full text-left text-[15px]" data-testid="runs-table">
                <thead className="text-[var(--text-muted)]">
                  <tr>
                    {["Run", "Length / m", "Swings", "T / s", "T² / s²", "Tap scatter / s"].map(
                      (h) => (
                        <th key={h} className="whitespace-nowrap py-1.5 pr-4 font-normal">
                          {h}
                        </th>
                      ),
                    )}
                    <th>
                      <span className="sr-only">Delete</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {runs.map((r, i) => (
                    <tr key={r.id} className="border-t border-[var(--border)]">
                      {rows[i].map((c, j) => (
                        <td key={j} className="py-1.5 pr-4">
                          {c}
                        </td>
                      ))}
                      <td className="py-1.5 text-right">
                        <button
                          type="button"
                          disabled={phase === "timing"}
                          aria-label={`Delete run ${r.id}`}
                          onClick={() => {
                            saveRuns(runs.filter((x) => x.id !== r.id));
                            // The pad shows the latest run; do not leave it on a deleted one.
                            if (phase === "done" && r === lastRun) newRun();
                          }}
                          className={`${SMALL_BUTTON} disabled:opacity-60`}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[14px] text-[var(--text-muted)]">
              Tap scatter is how far your taps typically fell from an even beat;
              smaller is better. Runs stay in this tab until you clear them or
              close it.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
