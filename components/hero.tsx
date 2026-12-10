"use client";

import { HeroHeadline } from "./hero-headline";
import { getMode } from "@/lib/notes";
import { renderMarkdown, wordCount } from "@/lib/markdown";
import { PROOFS } from "@/lib/content";
import { DownloadButton } from "./ui/download-button";
import { NoteList } from "./note-list";
import { MarkdownBlock } from "./ui/markdown-block";
import { Reveal } from "./ui/reveal";
import { Waveform } from "./ui/waveform";

const NOTE_LIST = [
  { name: "standup-2026-12-10.md" },
  { name: "bug-export-dupes.md" },
  { name: "adr-014-local-store.md" },
  { name: "1-1-priya.md" },
];

const standup = getMode("standup");
const standupMarkdown = renderMarkdown(standup);

export function Hero() {
  return (
    <section id="top" className="shell pt-12 sm:pt-16 lg:pt-20">
      <HeroHeadline />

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
              <NoteList notes={NOTE_LIST} />
            </aside>

            <div className="p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">transcript</span>
                <span className="num text-[10.5px] text-muted">38s</span>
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
                <span className="num text-[10.5px] text-muted">{wordCount(standupMarkdown)} words</span>
              </div>
              <MarkdownBlock source={standupMarkdown} className="mt-4" />
            </div>
          </div>

        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        <dl className="grid grid-cols-2 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
          {PROOFS.map((proof) => (
            <div key={proof.label} className="pr-4">
              <dt className="num text-[22px] font-medium leading-none tracking-[-0.02em] text-ink">{proof.value}</dt>
              <dd className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{proof.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
