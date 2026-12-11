"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Modal } from "./ui/modal";
import { CopyButton } from "./ui/copy-button";

const PLATFORMS = [
  { id: "macos", label: "macOS", command: "brew install --cask pulsenote", requirement: "macOS 13 or newer" },
  { id: "windows", label: "Windows", command: "winget install PulseNote.PulseNote", requirement: "Windows 11" },
  { id: "linux", label: "Linux", command: "curl -fsSL https://get.pulsenote.app | sh", requirement: "Ubuntu 22.04 or newer" },
] as const;

type PlatformId = (typeof PLATFORMS)[number]["id"];

const EASE = [0.22, 1, 0.36, 1] as const;

const swap = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 10 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -10 }),
};

export function DownloadDialog({ open, tier, onClose }: { open: boolean; tier: "free" | "pro"; onClose: () => void }) {
  const [platform, setPlatform] = useState<PlatformId>("macos");
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const index = PLATFORMS.findIndex((item) => item.id === platform);
  const active = PLATFORMS[index] ?? PLATFORMS[0];

  const select = (next: PlatformId) => {
    const nextIndex = PLATFORMS.findIndex((item) => item.id === next);
    setDirection(nextIndex > index ? 1 : -1);
    setPlatform(next);
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="download-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="download-title" className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
            Get PulseNote
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          data-autofocus
          className="press -mr-1 -mt-1 flex h-8 w-8 items-center justify-center rounded-[7px] text-muted hover:bg-mist hover:text-ink"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div role="tablist" aria-label="Platform" className="mt-6 flex gap-1 rounded-[8px] border border-line bg-mist p-1">
        {PLATFORMS.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={platform === item.id}
            onClick={() => select(item.id)}
            className={`press flex-1 rounded-[6px] px-2 py-1.5 text-[12.5px] font-medium ${
              platform === item.id ? "bg-white text-ink shadow-[0_1px_2px_rgba(11,12,14,0.06)]" : "text-muted hover:text-body"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-[9px] border border-line bg-mist/60 p-3">
        <div className="flex items-center justify-between gap-3">
          <div className="relative min-w-0 flex-1 overflow-hidden">
            {reduced ? (
              <code className="block truncate font-mono text-[12px] text-ink">{active.command}</code>
            ) : (
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.code
                  key={platform}
                  custom={direction}
                  variants={swap}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.16, ease: EASE }}
                  className="block truncate font-mono text-[12px] text-ink"
                >
                  {active.command}
                </motion.code>
              </AnimatePresence>
            )}
          </div>
          <CopyButton key={platform} text={active.command} label="Copy" compact />
        </div>
      </div>

      <div className="relative mt-2.5 h-[18px] overflow-hidden">
        {reduced ? (
          <p className="font-mono text-[10.5px] leading-relaxed text-muted">{active.requirement}</p>
        ) : (
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.p
              key={platform}
              custom={direction}
              variants={swap}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.16, ease: EASE, delay: 0.03 }}
              className="absolute inset-x-0 top-0 font-mono text-[10.5px] leading-relaxed text-muted"
            >
              {active.requirement}
            </motion.p>
          </AnimatePresence>
        )}
      </div>

      {tier === "pro" ? (
        <p className="mt-4 rounded-[9px] border border-accent-line bg-accent-soft px-3 py-2.5 text-[12.5px] leading-relaxed text-accent">
          Pro trial starts on first launch. 14 days, no card, no account.
        </p>
      ) : null}

      <p className="mt-5 text-[12.5px] leading-relaxed text-muted">
        Nothing phones home. The binary checks its own signature on start, then works offline.
      </p>
    </Modal>
  );
}

