"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The clip player. Real timing: a requestAnimationFrame clock over the note's
 * own duration, so pause holds the exact position, resume continues from it,
 * a click on the bars seeks, and the end returns to the start.
 *
 * The bars are data, not decoration: played bars go ink and a little taller,
 * the rest stay a light line colour, and the needle sits where the clock is.
 * Nothing here eases or pulses, so reduced motion needs no separate path.
 */
const BAR_COUNT = 64;

const HEIGHTS = Array.from({ length: BAR_COUNT }, (_, index) => {
  const detail = Math.abs(Math.sin(index * 1.7) * 0.6 + Math.sin(index * 0.43) * 0.4);
  const jitter = 0.74 + 0.26 * Math.abs(Math.sin(index * 7.13 + 1.3));
  const taper = 0.66 + 0.34 * Math.sin((index / (BAR_COUNT - 1)) * Math.PI);
  return Math.min(1, Math.max(0.16, (0.18 + detail * 0.82) * jitter * taper));
});

const toSeconds = (duration: string) => {
  const [minutes, seconds] = duration.split(":");
  const value = (Number.parseInt(minutes ?? "0", 10) || 0) * 60 + (Number.parseInt(seconds ?? "0", 10) || 0);
  return value > 0 ? value : 1;
};

const stamp = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

export function AudioPlayer({ file, duration, className = "" }: { file: string; duration: string; className?: string }) {
  const total = toSeconds(duration);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const playedRef = useRef(0);
  const anchorRef = useRef(0);
  const frameRef = useRef(0);
  const playingRef = useRef(false);

  const stopFrames = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
  }, []);

  const step = useCallback(
    (now: number) => {
      const elapsed = playedRef.current + (now - anchorRef.current) / 1000;
      if (elapsed >= total) {
        stopFrames();
        playingRef.current = false;
        playedRef.current = 0;
        anchorRef.current = 0;
        setPlaying(false);
        setProgress(0);
        return;
      }
      setProgress(elapsed / total);
      frameRef.current = requestAnimationFrame(step);
    },
    [stopFrames, total],
  );

  const toggle = useCallback(() => {
    if (playingRef.current) {
      playedRef.current += (performance.now() - anchorRef.current) / 1000;
      playingRef.current = false;
      stopFrames();
      setPlaying(false);
      return;
    }
    if (playedRef.current >= total - 0.05) playedRef.current = 0;
    anchorRef.current = performance.now();
    playingRef.current = true;
    stopFrames();
    setPlaying(true);
    frameRef.current = requestAnimationFrame(step);
  }, [step, stopFrames, total]);

  const seek = useCallback(
    (fraction: number) => {
      const clamped = Math.min(1, Math.max(0, fraction));
      playedRef.current = clamped >= 1 ? 0 : clamped * total;
      anchorRef.current = performance.now();
      setProgress(playedRef.current / total);
    },
    [total],
  );

  useEffect(() => stopFrames, [stopFrames]);

  const elapsed = progress * total;
  const needle = Math.min(100, Math.max(0, progress * 100));
  const clock = playing || progress > 0 ? stamp(elapsed) : duration;

  return (
    <div className={`flex items-center gap-2.5 rounded-[16px] border border-line bg-mist py-[7px] pl-2 pr-3 ${className}`}>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Pause ${file}` : `Play ${file}`}
        className="press flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink hover:border-line-strong"
      >
        {playing ? (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden="true">
            <rect x="2.4" y="2" width="2.7" height="8" rx="0.8" />
            <rect x="6.9" y="2" width="2.7" height="8" rx="0.8" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden="true">
            <path d="M3.5 2.1 9.5 6l-6 3.9z" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate font-mono text-[10px] text-body">{file}</span>
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted">{clock}</span>
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label={`Seek ${file}`}
          aria-valuemin={0}
          aria-valuemax={Math.round(total)}
          aria-valuenow={Math.round(elapsed)}
          aria-valuetext={`${stamp(elapsed)} of ${duration}`}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width > 0) seek((event.clientX - rect.left) / rect.width);
          }}
          onKeyDown={(event) => {
            const stride = event.shiftKey ? 10 : 2;
            if (event.key === "ArrowRight") {
              event.preventDefault();
              seek((elapsed + stride) / total);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              seek((elapsed - stride) / total);
            } else if (event.key === "Home") {
              event.preventDefault();
              seek(0);
            } else if (event.key === "End") {
              event.preventDefault();
              seek(0.999);
            }
          }}
          className="relative mt-1 flex h-9 cursor-pointer items-center justify-between gap-[1.5px] rounded-sm"
        >
          {HEIGHTS.map((height, index) => {
            const played = index / BAR_COUNT < progress;
            return (
              <span
                key={index}
                className={`w-px max-w-[2px] flex-1 rounded-full ${played ? "bg-ink" : "bg-ink/20"}`}
                style={{ height: `${Math.round((played ? Math.min(1, height * 1.12) : height * 0.86) * 100)}%` }}
              />
            );
          })}
          <span
            className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-ink"
            style={{ left: `${needle}%` }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -top-[2px] h-[5px] w-[5px] -translate-x-1/2 rounded-[1px] bg-ink"
            style={{ left: `${needle}%` }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
