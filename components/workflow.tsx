"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { WORKFLOW } from "@/lib/content";
import { MODES, getMode } from "@/lib/notes";
import { useSound } from "@/lib/sound";
import { CopyButton } from "./ui/copy-button";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";
import { Waveform } from "./ui/waveform";

function CaptureSpecimen() {
  const [held, setHeld] = useState(false);

  return (
    <div className="rounded-[10px] border border-line bg-mist/50 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="label">capture</span>
        <span className={`font-mono text-[10.5px] ${held ? "text-accent" : "text-muted"}`}>{held ? "rec 00:07" : "ready"}</span>
      </div>
      <Waveform active={held} className="mt-4" />
      <button
        type="button"
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
        onKeyDown={(event) => {
          if (event.key === " " || event.key === "Enter") setHeld(true);
        }}
        onKeyUp={() => setHeld(false)}
        className={`mt-4 inline-flex h-9 w-full select-none items-center justify-center gap-2 rounded-[7px] border text-[12.5px] font-medium transition-colors duration-200 ${
          held ? "border-accent-line bg-accent-soft text-accent" : "border-line bg-white text-body hover:border-line-strong hover:text-ink"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${held ? "bg-accent" : "bg-ink/30"}`} aria-hidden="true" />
        {held ? "Hold… release to stop" : "Hold to record"}
      </button>
    </div>
  );
}

function StructureSpecimen() {
  const [id, setId] = useState(MODES[0].id);
  const mode = getMode(id);
  const { play } = useSound();

  return (
    <div className="rounded-[10px] border border-line bg-mist/50 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="label">template</span>
        <span className="font-mono text-[10.5px] text-muted">~/.pulsenote/templates</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setId(item.id);
              play("tap");
            }}
            aria-pressed={id === item.id}
            className={`rounded-[6px] border px-2 py-1 font-mono text-[10.5px] transition-colors duration-200 ${
              id === item.id
                ? "border-accent-line bg-white text-accent"
                : "border-line bg-white/60 text-muted hover:border-line-strong hover:text-body"
            }`}
          >
            {item.id}.md
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-[7px] border border-line bg-white p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="space-y-1.5 font-mono text-[10.5px] text-body"
          >
            <li className="text-accent"># {mode.title.split(" — ")[0]}</li>
            {mode.sections.map((section) => (
              <li key={section.heading}>
                <span className="text-muted">## </span>
                {section.heading}
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SyncSpecimen() {
  const [target, setTarget] = useState<"git" | "obsidian">("git");
  const { play } = useSound();
  const snippet =
    target === "git"
      ? "git add notes/standup-2026-12-10.md\ngit commit -m \"Standup — Wed 10 Dec\""
      : "~/vault/work/standup/2026-12-10.md\nfront matter merged · 0 conflicts";

  return (
    <div className="rounded-[10px] border border-line bg-mist/50 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="label">destination</span>
        <div className="flex gap-1">
          {(["git", "obsidian"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setTarget(item);
                play("tap");
              }}
              aria-pressed={target === item}
              className={`rounded-[6px] border px-2 py-1 font-mono text-[10.5px] capitalize transition-colors duration-200 ${
                target === item
                  ? "border-accent-line bg-white text-accent"
                  : "border-line bg-white/60 text-muted hover:border-line-strong hover:text-body"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-[7px] border border-line bg-white p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={target}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="whitespace-pre-wrap break-words font-mono text-[10.5px] leading-[1.7] text-body"
          >
            {snippet}
          </motion.pre>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-muted">one file · one commit</span>
        <CopyButton text={snippet} compact />
      </div>
    </div>
  );
}

const SPECIMENS = { capture: CaptureSpecimen, structure: StructureSpecimen, sync: SyncSpecimen };

export function Workflow() {
  return (
    <section id="workflow" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        index="02"
        label="Workflow"
        aside="capture · structure · sync"
        title={
          <>
            Three steps. <span className="text-[#8d929a]">No meeting.</span>
          </>
        }
        lead="A note is a file, a template is a file, and the destination is a folder you already have. Nothing here needs a login."
      />

      <div className="mt-10 space-y-0">
        {WORKFLOW.map((step, index) => {
          const Specimen = SPECIMENS[step.id];
          return (
            <Reveal key={step.id} delay={index * 0.04}>
              <div className="grid gap-6 border-t border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] md:gap-14 md:py-10">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-accent">{step.index}</span>
                    <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink sm:text-[21px]">{step.title}</h3>
                  </div>
                  <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.62] text-body">{step.body}</p>
                  <p className="mt-4 font-mono text-[10.5px] text-muted">{step.meta}</p>
                </div>
                <Specimen />
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="border-t border-line pt-4 font-mono text-[10.5px] text-muted">
        same recording, three templates · nothing leaves the machine
      </p>
    </section>
  );
}
