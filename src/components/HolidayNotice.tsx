"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Holiday closure popup (asked for by Henry, 2026-12-10).
 *
 * Shows from 20 Dec 2026 to 3 Jan 2027 inclusive, Nairobi time, once per visit:
 * it opens on the first page a visitor lands on and stays closed while they
 * browse; a new visit (new tab/browser session) shows it again.
 * Add `?holiday-notice` to any URL to preview it outside those dates.
 * Remove this component after 3 Jan 2027.
 */
const SHOW_FROM = Date.parse("2026-12-20T00:00:00+03:00");
const SHOW_UNTIL = Date.parse("2027-01-04T00:00:00+03:00");
const SEEN_KEY = "hensa-holiday-notice-2026";

export default function HolidayNotice() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).has("holiday-notice");
    const now = Date.now();
    if (!preview && (now < SHOW_FROM || now >= SHOW_UNTIL)) return;
    try {
      if (!preview && sessionStorage.getItem(SEEN_KEY)) return;
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage blocked: still show it */
    }
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/55 px-0 backdrop-blur-sm sm:items-center sm:px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="holiday-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="animate-rise relative w-full max-w-md overflow-hidden rounded-t-3xl border border-ink/10 bg-cream shadow-[0_40px_80px_rgba(28,26,22,0.35)] sm:rounded-3xl">
        <div className="halftone pointer-events-none absolute -right-8 -top-8 h-32 w-32 text-orange/25" />

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-cream text-lg leading-none text-ink-soft transition-colors hover:border-orange hover:text-orange"
        >
          ×
        </button>

        <div className="relative p-7">
          <span className="spec inline-flex items-center gap-2 rounded-full bg-orange/12 px-3 py-1 text-[10px] text-orange-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            Holiday closure notice
          </span>

          <h2 id="holiday-title" className="font-display mt-4 text-2xl font-extrabold tracking-tight">
            Our offices are closed for the holidays
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Please note that our offices will be closed for the holiday season from{" "}
            <strong className="text-ink">21st December 2026</strong> and will reopen on{" "}
            <strong className="text-ink">4th January 2027</strong>.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            We wish all our valued clients and partners a Merry Christmas and a prosperous New Year!
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">Thank you for your continued support.</p>

          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="mt-6 w-full rounded-full bg-ink py-3 text-sm font-semibold text-cream transition-colors hover:bg-orange"
          >
            Continue to the website
          </button>
        </div>
      </div>
    </div>
  );
}
