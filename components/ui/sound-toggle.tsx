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
      className={`press inline-flex h-9 w-9 items-center justify-center rounded-[7px] text-muted transition-colors duration-200 hover:bg-mist hover:text-ink ${className}`}
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.2h2.1L7.9 3.6v8.8L4.6 9.8H2.5Z" />
          {enabled ? (
            <>
              <path d="M9.7 6.2a3 3 0 0 1 0 3.6" />
              <path d="M11.5 4.7a5.3 5.3 0 0 1 0 6.6" />
            </>
          ) : (
            <path d="M10.1 6.7l2.9 2.9M13 6.7l-2.9 2.9" />
          )}
        </g>
      </svg>
    </button>
  );
}

