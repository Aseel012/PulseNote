"use client";

import { useSound } from "@/lib/sound";

export function SoundToggle({ className = "" }: { className?: string }) {
  const { enabled, toggle } = useSound();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Sound on" : "Sound off"}
      title={enabled ? "Sound on" : "Sound off"}
      className={`inline-flex h-9 items-center gap-2 rounded-[7px] border px-2.5 transition-colors duration-200 ${
        enabled
          ? "border-accent-line bg-accent-soft text-accent"
          : "border-line bg-white text-muted hover:border-line-strong hover:text-body"
      } ${className}`}
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M2 6.2v3.6M5 4.4v7.2M8 2.6v10.8M11 5v6M14 6.6v2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity={enabled ? 1 : 0.55} />
        {enabled ? null : <path d="M2.4 13.6 13.6 2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />}
      </svg>
      <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:inline">
        {enabled ? "sound on" : "sound off"}
      </span>
    </button>
  );
}
