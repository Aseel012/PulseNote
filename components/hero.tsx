"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { HeroHeadline } from "./hero-headline";
import { NOTEBOOK } from "@/lib/notes";
import { renderNote, wordCount } from "@/lib/markdown";
import { DownloadButton } from "./ui/download-button";
import { NoteList } from "./note-list";
import { IsoHero } from "./ui/iso-hero";
import { MarkdownBlock } from "./ui/markdown-block";
import { Reveal } from "./ui/reveal";
import { AudioPlayer } from "./ui/audio-player";

const FADE = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

const pad = (duration: string) => (duration.length === 4 ? `0${duration}` : duration);

export function Hero() {
  const [active, setActive] = useState(0);
  const note = NOTEBOOK[active] ?? NOTEBOOK[0];
  const markdown = renderNote(note);
  const words = wordCount(markdown);

  return (
    <section id="top" className="shell pt-7 sm:pt-16 lg:pt-20">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-14">
        <div>
          <HeroHeadline />

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[60ch] text-pretty text-[15.5px] leading-[1.6] text-body sm:mt-7 sm:text-[16px]">
              PulseNote records your voice, structures it with the template you picked, and writes the Markdown to your repo or your
              vault. Everything runs on your machine.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <DownloadButton>Download for macOS</DownloadButton>
            <a
              href="#demo"
              className="press group inline-flex h-11 items-center justify-center gap-2 rounded-[9px] border border-line-strong bg-white px-4 text-[13.5px] font-medium text-ink hover:border-ink/25 hover:bg-mist"
            >
              See it work
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" aria-hidden="true">
                <path d="M3 8h9.2M8.8 4.4 12.4 8l-3.6 3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Reveal>
        </div>

        <div className="hidden lg:block">
          <IsoHero className="w-full" />
        </div>
      </div>

      <Reveal delay={0.32} className="mt-9 lg:hidden">
        <IsoHero variant="compact" className="mx-auto w-full max-w-[300px]" />
      </Reveal>

      <Reveal delay={0.38} className="mt-10 sm:mt-14">
        <div className="overflow-hidden rounded-[14px] border border-line bg-white">
          <div className="flex h-11 items-center justify-between gap-3 border-b border-line px-3.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                <span className="h-[7px] w-[7px] rounded-full bg-line-strong" />
                <span className="h-[7px] w-[7px] rounded-full bg-line-strong" />
                <span className="h-[7px] w-[7px] rounded-full bg-line-strong" />
              </span>
              <span className="truncate font-mono text-[11px] text-muted">~/notes/{note.file}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-accent" />
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
              </span>
              <span className="font-mono text-[10.5px] text-body">rec {pad(note.duration)}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-[176px_minmax(0,1fr)] lg:grid-cols-[176px_minmax(0,1fr)_minmax(0,1.04fr)]">
            <aside className="hidden border-r border-line p-3 md:block">
              <p className="label px-1 pb-2">notes</p>
              <NoteList notes={NOTEBOOK.map((item) => ({ name: item.file }))} active={active} onSelect={setActive} />
            </aside>

            <div className="p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">transcript</span>
                <span className="num text-[10.5px] text-muted">{note.duration}</span>
              </div>
              <AudioPlayer key={note.file} file={note.file} duration={note.duration} className="mt-4" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={note.file}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={FADE}
                  className="mt-5 space-y-3.5"
                >
                  {note.transcript.map((line) => (
                    <li key={line.at} className="flex gap-3">
                      <span className="w-8 shrink-0 pt-[3px] font-mono text-[10px] text-muted">{line.at}</span>
                      <span className="text-[13px] leading-[1.55] text-body">{line.text}</span>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            <div className="border-t border-line bg-[#fcfcfb] p-4 sm:p-5 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">markdown</span>
                <span className="num text-[10.5px] text-muted">{words} words</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={note.file} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={FADE}>
                  <MarkdownBlock source={markdown} className="mt-4" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
