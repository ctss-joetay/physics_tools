"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Card } from "@/lib/definitions";
import { returnToStack } from "@/lib/flashcards";

/** Sideways travel that counts as a swipe, and as more than a shaky tap. */
const SWIPE_PX = 80;
const TAP_SLOP_PX = 8;
const EXIT_MS = 200;

type Answer = "known" | "missed";

/**
 * Tap to reveal, then swipe right if recalled or left if not. The buttons
 * and arrow keys do the same for anyone who cannot swipe.
 */
export default function FlashcardStack({ deck }: { deck: Card[] }) {
  const [stack, setStack] = useState(deck);
  const [turn, setTurn] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<Answer | null>(null);
  const start = useRef<{ id: number; x: number } | null>(null);
  const dragged = useRef(false);
  // Taps are read from the pointer, because a touch browser can leave out the
  // click after a swipe. Clicks still count from a keyboard or screen reader.
  const ignoreClick = useRef(false);

  const canAnswer = revealed && !leaving;
  const answer = (a: Answer) => {
    if (canAnswer) setLeaving(a);
  };

  // Let the card slide off before the next one takes its place.
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => {
      setStack((s) => (leaving === "known" ? s.slice(1) : returnToStack(s)));
      setTurn((t) => t + 1);
      ignoreClick.current = false;
      setRevealed(false);
      setDx(0);
      setLeaving(null);
    }, EXIT_MS);
    return () => clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!canAnswer || e.repeat) return;
      if (e.key === "ArrowRight") setLeaving("known");
      if (e.key === "ArrowLeft") setLeaving("missed");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canAnswer]);

  if (stack.length === 0) {
    return (
      <p
        role="status"
        className="py-24 text-center text-2xl font-semibold tracking-tight"
      >
        Congratulations! You are all done :)
      </p>
    );
  }

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (leaving || !e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { id: e.pointerId, x: e.clientX };
    dragged.current = false;
    ignoreClick.current = false;
  };

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (start.current?.id !== e.pointerId) return;
    const travel = e.clientX - start.current.x;
    if (!dragged.current) {
      if (Math.abs(travel) <= TAP_SLOP_PX) return;
      dragged.current = true;
      setDragging(true);
    }
    // An unrevealed card only gives a little: there is nothing to mark yet.
    setDx(revealed ? travel : travel * 0.15);
  };

  const endDrag = (e: PointerEvent<HTMLButtonElement>, cancelled: boolean) => {
    if (start.current?.id !== e.pointerId) return;
    const travel = e.clientX - start.current.x;
    start.current = null;
    ignoreClick.current = true;
    setDragging(false);
    if (!cancelled && !dragged.current) {
      setRevealed((r) => !r);
    } else if (!cancelled && canAnswer && Math.abs(travel) >= SWIPE_PX) {
      answer(travel > 0 ? "known" : "missed");
    } else {
      setDx(0);
    }
  };

  const card = stack[0];
  const lean: Answer | null =
    leaving ??
    (revealed && Math.abs(dx) >= SWIPE_PX
      ? dx > 0
        ? "known"
        : "missed"
      : null);
  const x = leaving ? (leaving === "known" ? "110vw" : "-110vw") : `${dx}px`;

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <p
        data-testid="cards-left"
        className="tabular text-center text-[14px] text-[var(--text-secondary)]"
      >
        {stack.length} {stack.length === 1 ? "card" : "cards"} left
      </p>

      {/* Clips the card as it slides off, without a sideways scrollbar. */}
      <div className="-mx-4 overflow-x-clip px-4">
        <button
          key={turn}
          type="button"
          data-testid="flashcard"
          aria-live="polite"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(e) => endDrag(e, false)}
          onPointerCancel={(e) => endDrag(e, true)}
          onClick={() => {
            if (!ignoreClick.current && !leaving) setRevealed((r) => !r);
            ignoreClick.current = false;
          }}
          style={{
            // Up and down still scrolls the page; sideways is the swipe.
            touchAction: "pan-y",
            transform: `translateX(${x}) rotate(${leaving ? 0 : dx / 40}deg)`,
            transition: dragging ? "none" : `transform ${EXIT_MS}ms ease-out`,
          }}
          className={`flex min-h-80 w-full select-none flex-col items-center justify-center gap-5 rounded-2xl border-2 bg-[var(--surface-1)] p-6 text-center shadow-sm ${
            lean === "known"
              ? "border-[var(--good)]"
              : lean === "missed"
                ? "border-[var(--critical)]"
                : "border-[var(--border)]"
          }`}
        >
          <span data-testid="term" className="text-2xl font-semibold">
            {card.term}
          </span>
          {revealed ? (
            <span
              data-testid="definition"
              className="block text-[18px] leading-relaxed first-letter:uppercase"
            >
              {card.definition}
            </span>
          ) : (
            <span className="text-[14px] text-[var(--text-muted)]">
              Tap to reveal the definition
            </span>
          )}
        </button>
      </div>

      <div className={`flex gap-3 ${revealed ? "" : "invisible"}`}>
        <button
          type="button"
          disabled={!canAnswer}
          onClick={() => answer("missed")}
          className="flex-1 rounded-lg border border-[var(--critical)] px-4 py-3 text-[15px] font-medium text-[var(--critical)]"
        >
          ← Could not recall
        </button>
        <button
          type="button"
          disabled={!canAnswer}
          onClick={() => answer("known")}
          className="flex-1 rounded-lg border border-[var(--good)] px-4 py-3 text-[15px] font-medium text-[var(--good)]"
        >
          Recalled it →
        </button>
      </div>
    </div>
  );
}
