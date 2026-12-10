"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FEATURES, type Feature } from "@/lib/content";
import { MODES } from "@/lib/notes";
import { useSound } from "@/lib/sound";
import { CopyButton } from "./ui/copy-button";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

function StoreSpecimen() {
  return (
    <div className="space-y-1.5 font-mono text-[10.5px]">
      <div className="flex items-baseline justify-between gap-2 rounded-[6px] px-2 py-1.5 transition-colors duration-200 hover:bg-mist">
        <span className="truncate text-body">notes.db</span>
        <span className="shrink-0 text-muted">62 KB</span>
      </div>
      <div className="flex items-baseline justify-between gap-2 rounded-[6px] px-2 py-1.5 transition-colors duration-200 hover:bg-mist">
        <span className="truncate text-body">notes/</span>
        <span className="shrink-0 text-muted">14 files</span>
      </div>
      <div className="flex items-baseline justify-between gap-2 rounded-[6px] px-2 py-1.5 transition-colors duration-200 hover:bg-mist">
        <span className="truncate text-accent">pn reindex</span>
        <span className="shrink-0 text-muted">rebuild</span>
      </div>
    </div>
  );
}

function CliSpecimen() {
  const command = "pn new standup";
  return (
    <div className="flex items-center justify-between gap-2 rounded-[7px] border border-line bg-mist/60 px-2.5 py-2">
      <code className="truncate font-mono text-[11px] text-ink">
        <span className="text-muted">$ </span>
        {command}
      </code>
      <CopyButton text={command} compact label="Copy" />
    </div>
  );
}

function TemplatesSpecimen() {
  const [index, setIndex] = useState(0);
  const { play } = useSound();

  return (
    <div>
      <div className="flex flex-wrap gap-1">
        {MODES.map((mode, position) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => {
              setIndex(position);
              play("tap");
            }}
            aria-pressed={index === position}
            className={`rounded-[5px] border px-1.5 py-0.5 font-mono text-[10px] transition-colors duration-200 ${
              index === position ? "border-accent-line bg-white text-accent" : "border-line text-muted hover:text-body"
            }`}
          >
            {mode.id}.md
          </button>
        ))}
      </div>
      <div className="mt-2.5 min-h-[54px] rounded-[6px] border border-line bg-mist/60 p-2.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="whitespace-pre-wrap font-mono text-[10px] leading-[1.7] text-body"
          >
            {`# ${MODES[index].title.split(" — ")[0]}\n` + MODES[index].sections.map((section) => `## ${section.heading}`).join("\n")}
          </motion.pre>
        </AnimatePresence>
      </div>
    </div>
  );
}

const COMMITS = [
  { hash: "4c1a09f", subject: "Standup — Wed 10 Dec" },
  { hash: "9d3e7b2", subject: "Bug — duplicate front matter" },
  { hash: "1f80c4d", subject: "ADR 014 — files are the source" },
];

function GitSpecimen() {
  return (
    <ul className="space-y-1 font-mono text-[10px]">
      {COMMITS.map((commit) => (
        <li
          key={commit.hash}
          className="flex items-baseline gap-2 rounded-[5px] px-1.5 py-1 transition-colors duration-200 hover:bg-mist"
        >
          <span className="text-muted">{commit.hash}</span>
          <span className="truncate text-body">{commit.subject}</span>
        </li>
      ))}
    </ul>
  );
}

function VaultSpecimen() {
  return (
    <div className="space-y-1.5 font-mono text-[10px]">
      <div className="flex items-center gap-2 rounded-[5px] px-1.5 py-1">
        <span className="truncate text-muted">templates/standup.md</span>
      </div>
      <div className="flex items-center gap-2 pl-1.5 text-muted" aria-hidden="true">
        <span className="text-accent">↓</span>
        <span>destination</span>
      </div>
      <div className="flex items-center gap-2 rounded-[5px] bg-mist px-1.5 py-1">
        <span className="truncate text-body">~/vault/work/standup/</span>
      </div>
    </div>
  );
}

function NetworkSpecimen() {
  return (
    <div className="rounded-[6px] border border-line bg-mist/60 p-2.5 font-mono text-[10px] leading-[1.8]">
      <p className="text-body">egress.log</p>
      <p className="text-muted">— no endpoints configured</p>
      <p className="text-muted">— 0 requests since install</p>
      <p className="text-accent">local only</p>
    </div>
  );
}

const SPECIMENS: Record<Feature["id"], () => React.JSX.Element> = {
  store: StoreSpecimen,
  cli: CliSpecimen,
  templates: TemplatesSpecimen,
  git: GitSpecimen,
  vault: VaultSpecimen,
  network: NetworkSpecimen,
};

export function Features() {
  return (
    <section id="features" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        index="03"
        label="Developer features"
        aside="six things that matter"
        title={
          <>
            Built for the repo <span className="text-[#8d929a]">you already have.</span>
          </>
        }
        lead="No new format, no new cloud, no second place to look. If it is not a file you can read and a command you can run, it is not here."
      />

      <Reveal className="mt-10">
        <div className="grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Specimen = SPECIMENS[feature.id];
            return (
              <motion.article
                key={feature.id}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="group flex h-full flex-col bg-white p-5 transition-colors duration-200 hover:bg-[#fdfdfc]"
              >
                <p className="label">{feature.label}</p>
                <h3 className="mt-3 text-[14.5px] font-medium leading-[1.4] tracking-[-0.01em] text-ink">{feature.title}</h3>
                <p className="mt-2 text-[12.5px] leading-[1.6] text-muted">{feature.body}</p>
                <div className="mt-auto pt-4">
                  <Specimen />
                </div>
              </motion.article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
