"use client";

import { useState } from "react";
import { Modal } from "./ui/modal";
import { CopyButton } from "./ui/copy-button";

const PLATFORMS = [
  { id: "macos", label: "macOS", command: "brew install --cask pulsenote", requirement: "macOS 13 or newer · Apple silicon and Intel" },
  { id: "windows", label: "Windows", command: "winget install PulseNote.PulseNote", requirement: "Windows 11 · x64 and arm64" },
  { id: "linux", label: "Linux", command: "curl -fsSL https://get.pulsenote.app | sh", requirement: "Ubuntu 22.04+ · AppImage and deb" },
] as const;

type PlatformId = (typeof PLATFORMS)[number]["id"];

export function DownloadDialog({ open, tier, onClose }: { open: boolean; tier: "free" | "pro"; onClose: () => void }) {
  const [platform, setPlatform] = useState<PlatformId>("macos");
  const active = PLATFORMS.find((item) => item.id === platform) ?? PLATFORMS[0];

  return (
    <Modal open={open} onClose={onClose} labelledBy="download-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="download-title" className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
            Get PulseNote
          </h2>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">v1.4 · 24 MB · signed</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          data-autofocus
          className="-mr-1 -mt-1 flex h-8 w-8 items-center justify-center rounded-[7px] text-muted transition-colors hover:bg-mist hover:text-ink"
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
            onClick={() => setPlatform(item.id)}
            className={`flex-1 rounded-[6px] px-2 py-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
              platform === item.id ? "bg-white text-ink shadow-[0_1px_2px_rgba(11,12,14,0.06)]" : "text-muted hover:text-body"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-[9px] border border-line bg-mist/60 p-3">
        <div className="flex items-center justify-between gap-3">
          <code className="min-w-0 truncate font-mono text-[12px] text-ink">{active.command}</code>
          <CopyButton text={active.command} label="Copy" compact />
        </div>
      </div>
      <p className="mt-2.5 font-mono text-[10.5px] leading-relaxed text-muted">{active.requirement}</p>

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
