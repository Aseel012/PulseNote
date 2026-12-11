"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Waveform } from "./waveform";

/**
 * Hero product shot: the PulseNote window itself, not a drawing of an idea.
 * Chrome, note list, live capture with the running timer, and the Markdown it
 * commits, so the whole voice-to-file loop reads in one glance.
 *
 * `compact` is the phone shot: the note list is dropped, chrome, waveform and
 * the output strip stay.
 */
const NOTE = "adr-014-local-store.md";
const OUT_PATH = `~/PulseNote/notes/${NOTE}`;

const ROWS = ["adr-014-local-store", "standup-2026-12-10", "1-1-priya"];

const LINES = [
  { at: "00:04", text: "Notes stay in SQLite and Markdown" },
  { at: "00:26", text: "Reason: people already trust files" },
  { at: "00:48", text: "Every write is a file write, so a write queue" },
];

export function IsoHero({ className = "", variant = "full" }: { className?: string; variant?: "full" | "compact" }) {
  const reduced = useReducedMotion();
  const compact = variant === "compact";
  const [seconds, setSeconds] = useState(64);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setSeconds((s) => (s >= 599 ? 64 : s + 1)), 1000);
    return () => window.clearInterval(id);
  }, [reduced]);

  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const lines = compact ? LINES.slice(0, 2) : LINES;

  return (
    <div className={className} aria-hidden="true">
      <div className="overflow-hidden rounded-[10px] border border-line bg-white">
        {/* title bar */}
        <div className="flex h-9 items-center justify-between gap-2 border-b border-line bg-mist px-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex shrink-0 gap-1">
              <span className="h-[6px] w-[6px] rounded-full bg-line-strong" />
              <span className="h-[6px] w-[6px] rounded-full bg-line-strong" />
              <span className="h-[6px] w-[6px] rounded-full bg-line-strong" />
            </span>
            <span className="truncate font-mono text-[10px] text-muted">~/notes/{NOTE}</span>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-accent-line bg-white py-[3px] pl-1.5 pr-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-accent" />
              {!reduced && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-accent/40"
                  animate={{ opacity: [0.7, 0, 0.7], scale: [1, 2.6, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-body">rec</span>
          </span>
        </div>

        <div className={compact ? "" : "grid grid-cols-[124px_minmax(0,1fr)]"}>
          {/* note list */}
          {!compact && (
            <div className="border-r border-line">
              <p className="px-2 pb-1 pt-2 font-mono text-[8.5px] uppercase tracking-[0.15em] text-muted">notes</p>
              <ul>
                {ROWS.map((row, index) => (
                  <li
                    key={row}
                    className={`truncate border-l-2 py-[5px] pl-1.5 pr-2 font-mono text-[9px] ${
                      index === 0 ? "border-accent bg-accent-soft text-ink" : "border-transparent text-muted"
                    }`}
                  >
                    {row}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* capture */}
          <div className="px-2.5 py-2">
            <div className="flex items-center gap-2">
              <Waveform active className="h-8 min-w-0 flex-1" />
              <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink">{clock}</span>
            </div>
            <div className="mt-1.5 space-y-[3px]">
              {lines.map((line) => (
                <p key={line.at} className="flex min-w-0 gap-1.5 font-mono text-[9px] leading-[1.5]">
                  <span className="shrink-0 text-muted">{line.at}</span>
                  <span className="truncate text-body">{line.text}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* output */}
        <div className="flex items-center justify-between gap-2 border-t border-line px-2.5 py-[6px]">
          <span className={`truncate font-mono text-muted ${compact ? "text-[8.5px]" : "text-[9px]"}`}>{OUT_PATH}</span>
          <span className={`flex shrink-0 items-center gap-1 font-mono text-ink ${compact ? "text-[8.5px]" : "text-[9px]"}`}>
            <svg viewBox="0 0 10 10" fill="none" className="h-[9px] w-[9px]">
              <path d="M1.6 5.3 3.9 7.6 8.4 2.6" stroke="#2444e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            committed
          </span>
        </div>
      </div>
    </div>
  );
}
