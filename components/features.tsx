"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FEATURES, type Feature } from "@/lib/content";
import { MODES } from "@/lib/notes";
import { useSound } from "@/lib/sound";
import { CopyButton } from "./ui/copy-button";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

/**
 * One specimen grammar for all six cards: a row is 32px tall with 8px side
 * padding, a panel is filled with the same 8px vertical padding, and no
 * specimen adds vertical padding of its own. The slot is bottom-anchored in a
 * shared min-height, so the last line of every specimen in a row sits on one
 * baseline and the columns line up.
 */
const ROW = "flex h-8 items-center gap-2 rounded-[6px] px-2 transition-colors duration-200";
const PANEL = "rounded-[6px] bg-mist px-2.5 py-2 transition-colors duration-200 hover:bg-[#f2f2ef]";
const SLOT = "mt-auto flex flex-col justify-end pt-4 sm:min-h-[112px]";

function StoreSpecimen() {
  return (
    <div className="space-y-1.5 font-mono text-[10.5px]">
      <div className={`${ROW} justify-between hover:bg-mist`}>
        <span className="min-w-0 truncate text-body">notes.db</span>
        <span className="shrink-0 text-muted">index only</span>
      </div>
      <div className={`${ROW} justify-between hover:bg-mist`}>
        <span className="min-w-0 truncate text-body">notes/</span>
        <span className="shrink-0 text-muted">markdown</span>
      </div>
      <div className={`${ROW} justify-between hover:bg-mist`}>
        <span className="min-w-0 truncate text-accent">pn reindex</span>
        <span className="shrink-0 text-muted">rebuilds it</span>
      </div>
    </div>
  );
}

function CliSpecimen() {
  const command = "pn new standup";
  return (
    <div className={`${ROW} -mx-2 justify-between hover:bg-mist`}>
      <code className="min-w-0 truncate font-mono text-[11px] text-ink">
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
            className={`rounded-[5px] px-1.5 py-0.5 font-mono text-[10px] transition duration-200 active:scale-[0.97] ${
              index === position ? "bg-accent-soft text-accent" : "text-muted hover:bg-mist hover:text-body"
            }`}
          >
            {mode.id}.md
          </button>
        ))}
      </div>
      <div className={`mt-2.5 ${PANEL}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="whitespace-pre-wrap font-mono text-[10px] leading-[1.6] text-body"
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
    <ul className="space-y-1.5 font-mono text-[10.5px]">
      {COMMITS.map((commit) => (
        <li key={commit.hash} className={`${ROW} hover:bg-mist`}>
          <span className="shrink-0 text-muted">{commit.hash}</span>
          <span className="min-w-0 truncate text-body">{commit.subject}</span>
        </li>
      ))}
    </ul>
  );
}

function VaultSpecimen() {
  return (
    <div className="space-y-1.5 font-mono text-[10.5px]">
      <div className={ROW}>
        <span className="min-w-0 truncate text-muted">templates/standup.md</span>
      </div>
      <div className={`${ROW} text-muted`} aria-hidden="true">
        <span className="text-accent">↓</span>
        <span>destination</span>
      </div>
      <div className={`${ROW} bg-mist`}>
        <span className="min-w-0 truncate text-body">~/vault/work/standup/</span>
      </div>
    </div>
  );
}

function NetworkSpecimen() {
  return (
    <div className={`${PANEL} font-mono text-[10px] leading-[1.6]`}>
      <p className="text-body">egress.log</p>
      <p className="text-muted">— no endpoints configured</p>
      <p className="text-muted">— nothing to send</p>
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
        label="Developer features"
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
              <article
                key={feature.id}
                className="lift group flex h-full flex-col bg-white p-5 transition-colors duration-200 hover:bg-[#fdfdfc]"
              >
                <p className="label transition-colors duration-200 group-hover:text-ink">{feature.label}</p>
                <h3 className="mt-3 text-[14.5px] font-medium leading-[1.4] tracking-[-0.01em] text-ink">{feature.title}</h3>
                <p className="mt-2 text-[12.5px] leading-[1.6] text-muted">{feature.body}</p>
                <div className={SLOT}>
                  <Specimen />
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

