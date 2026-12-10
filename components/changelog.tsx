"use client";

import { CHANGELOG_FILE } from "@/lib/content";
import { CopyButton } from "./ui/copy-button";
import { MarkdownBlock } from "./ui/markdown-block";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

export function Changelog() {
  return (
    <section id="release-notes" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        label="Release notes"
        title={
          <>
            What it does <span className="text-[#8d929a]">now.</span>
          </>
        }
        lead="This is the file the app writes next to your notes. It describes what the software does today, in the order you use it."
      />

      <Reveal className="mt-10">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_268px]">
        <div className="overflow-hidden rounded-[12px] border border-line bg-white shadow-frame">
          <div className="flex h-11 items-center justify-between gap-3 border-b border-line px-3.5 sm:px-4">
            <span className="font-mono text-[11px] text-muted">CHANGELOG.md</span>
            <CopyButton text={CHANGELOG_FILE} compact label="Copy file" copiedLabel="Copied" />
          </div>
          <div className="bg-[#fcfcfb] p-5 sm:p-7">
            <MarkdownBlock source={CHANGELOG_FILE} />
          </div>
        </div>
        <aside className="rounded-[12px] border border-line bg-white p-4">
          <p className="label">what it writes</p>
          <pre className="mt-3 font-mono text-[10.5px] leading-[1.95] text-body">
{`~/.pulsenote/
  templates/
    standup.md
    bug.md
    decision.md
  config.toml`}
          </pre>
        </aside>
        </div>
      </Reveal>
    </section>
  );
}
