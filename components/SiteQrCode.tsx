"use client";

import { useRef, useState } from "react";
import { SITE_QR_PATH, SITE_QR_SIZE, SITE_URL } from "@/lib/site-qr";

function QrImage() {
  return (
    <svg
      viewBox={`0 0 ${SITE_QR_SIZE} ${SITE_QR_SIZE}`}
      className="block h-full w-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={SITE_QR_PATH} fill="#000" />
    </svg>
  );
}

/**
 * QR code for the site. A tap grows it from its place on the page to the
 * middle of the screen; another tap sends it back. The large copy is laid out
 * at full size and scaled down to cover the small one, so it stays sharp.
 */
export default function SiteQrCode() {
  const tile = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const card = useRef<HTMLButtonElement>(null);
  const [lifted, setLifted] = useState(false);

  /** Put the large copy exactly over the small one. */
  function coverTile() {
    const from = tile.current!.getBoundingClientRect();
    const el = card.current!;
    // Offsets ignore transforms, so this also works part-way through a move.
    const x = from.left - el.offsetLeft;
    const y = from.top - el.offsetTop;
    el.style.transform = `translate(${x}px, ${y}px) scale(${from.width / el.offsetWidth})`;
  }

  function expand() {
    const d = dialog.current!;
    const el = card.current!;
    if (!d.open) {
      d.showModal();
      // Jump to the start position, or the move to it would animate too.
      el.style.transition = "none";
      coverTile();
      el.getBoundingClientRect();
      el.style.transition = "";
    }
    setLifted(true);
    d.dataset.expanded = "true";
    el.style.transform = "none";
  }

  async function shrink() {
    const d = dialog.current!;
    delete d.dataset.expanded;
    coverTile();
    try {
      await Promise.all(card.current!.getAnimations().map((a) => a.finished));
    } catch {
      return; // Tapped again part-way: the code is growing back.
    }
    d.close();
  }

  return (
    <>
      <button
        ref={tile}
        type="button"
        onClick={expand}
        aria-label="Enlarge QR code"
        className={`h-22 w-22 shrink-0 cursor-zoom-in overflow-hidden rounded-[6%] bg-white ${
          lifted ? "opacity-0" : ""
        }`}
      >
        <QrImage />
      </button>

      <dialog
        ref={dialog}
        aria-label="QR code for this website"
        onClick={() => (dialog.current!.dataset.expanded ? shrink() : expand())}
        onCancel={(e) => {
          e.preventDefault();
          shrink();
        }}
        onClose={() => {
          delete dialog.current!.dataset.expanded;
          setLifted(false);
        }}
        className="qr-spotlight"
      >
        <div className="qr-backdrop" />
        <button
          ref={card}
          type="button"
          aria-label="Shrink QR code"
          className="qr-card"
        >
          <QrImage />
        </button>
        <p className="qr-address">{SITE_URL.replace("https://", "")}</p>
      </dialog>
    </>
  );
}
