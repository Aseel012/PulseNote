"use client";

import { motion, useReducedMotion } from "motion/react";
import { getMode } from "@/lib/notes";
import { renderMarkdown } from "@/lib/markdown";
import { SPECS, VERSION } from "@/lib/content";
import { DownloadButton } from "./ui/download-button";
import { MarkdownBlock } from "./ui/markdown-block";
import { Reveal } from "./ui/reveal";
import { Waveform } from "./ui/waveform";

const NOTE_LIST = [
  { name: "standup-2026-12-10.md", meta: "today", active: true },
  { name: "bug-export-dupes.md", meta: "9 dec", active: false },
  { name: "adr-014-local-store.md", meta: "8 dec", active: false },
  { name: "1-1-priya.md", meta: "5 dec", active: false },
];

const standup = getMode("standup");

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="shell pt-12 sm:pt-16 lg:pt-20">
      <div className="flex items-center gap-3">
        <span className="label text-body">v{VERSION}</span>
        <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
        <span className="label">local-first</span>
        <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
        <span className="label">no account</span>
      </div>

      <motion.h1
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 max-w-[15ch] text-[clamp(2.65rem,7.4vw,4.85rem)] font-semibold leading-[0.97] tracking-[-0.042em] text-ink"
      >
        Talk for a minute.
        <span className="block text-[#8d929a]">
          Commit a{" "}
          <span className="relative inline-block">
            clean note
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-accent sm:-bottom-1.5"
            />
          </span>
          .
        </span>
      </motion.h1>

      <Reveal delay={0.15}>
        <p className="mt-7 max-w-[54ch] text-[16px] leading-[1.62] text-body sm:text-[17px]">
          PulseNote records your voice, structures it with the template you picked, and writes the Markdown to your repo or your
          vault. Everything runs on your machine.
        </p>
      </Reveal>

      <Reveal delay={0.22} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <DownloadButton>Download for macOS</DownloadButton>
        <a
          href="#demo"
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-[9px] px-2 text-[13.5px] font-medium text-body transition-colors hover:text-ink"
        >
          See it work
          <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" aria-hidden="true">
            <path d="M3 8h9.2M8.8 4.4 12.4 8l-3.6 3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </Reveal>

      <Reveal delay={0.28}>
        <p className="mt-4 font-mono text-[11px] tracking-[0.02em] text-muted">free · 24 MB · macOS, Windows, Linux</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 sm:mt-14">
        <div className="overflow-hidden rounded-[14px] border border-line bg-white shadow-frame">
          <div className="flex h-11 items-center justify-between gap-3 border-b border-line px-3.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                <span className="h-[7px] w-[7px] rounded-full bg-line-strong" />
                <span className="h-[7px] w-[7px] rounded-full bg-line-strong" />
                <span className="h-[7px] w-[7px] rounded-full bg-line-strong" />
              </span>
              <span className="truncate font-mono text-[11px] text-muted">~/notes/standup-2026-12-10.md</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-accent" />
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
              </span>
              <span className="font-mono text-[10.5px] text-body">rec 00:38</span>
            </div>
          </div>

          <div className="grid md:grid-cols-[176px_minmax(0,1fr)] lg:grid-cols-[176px_minmax(0,1fr)_minmax(0,1.04fr)]">
            <aside className="hidden border-r border-line p-3 md:block">
              <p className="label px-1 pb-2">notes</p>
              <ul className="space-y-0.5">
                {NOTE_LIST.map((note) => (
                  <li key={note.name}>
                    <span
                      className={`flex items-center justify-between gap-2 rounded-[6px] px-2 py-1.5 ${
                        note.active ? "bg-accent-soft" : ""
                      }`}
                    >
                      <span
                        className={`truncate font-mono text-[10.5px] ${note.active ? "text-accent" : "text-body"}`}
                      >
                        {note.name}
                      </span>
                      <span className="shrink-0 font-mono text-[9.5px] text-[#5f646c]">{note.meta}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">transcript</span>
                <span className="font-mono text-[10.5px] text-muted">38s · on-device</span>
              </div>
              <Waveform active className="mt-4" />
              <ul className="mt-5 space-y-3.5">
                {standup.transcript.map((line) => (
                  <li key={line.at} className="flex gap-3">
                    <span className="w-8 shrink-0 pt-[3px] font-mono text-[10px] text-muted">{line.at}</span>
                    <span className="text-[13px] leading-[1.55] text-body">{line.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line bg-[#fcfcfb] p-4 sm:p-5 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">markdown</span>
                <span className="font-mono text-[10.5px] text-muted">96 words</span>
              </div>
              <MarkdownBlock source={renderMarkdown(standup)} className="mt-4" />
            </div>
          </div>

          <div className="flex h-9 items-center justify-between gap-3 border-t border-line px-3.5 font-mono text-[10.5px] text-muted sm:px-4">
            <span className="truncate">sqlite · 14 notes · 0 requests</span>
            <span className="hidden shrink-0 sm:inline">⌘S saved</span>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        <dl className="grid grid-cols-2 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
          {SPECS.map((spec) => (
            <div key={spec.label} className="pr-4">
              <dt className="text-[13px] font-medium text-ink">{spec.value}</dt>
              <dd className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{spec.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
