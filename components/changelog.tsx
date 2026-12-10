"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { RELEASES } from "@/lib/content";
import { useSound } from "@/lib/sound";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

export function Changelog() {
  const [open, setOpen] = useState<string | null>(RELEASES[0].version);
  const { play } = useSound();
  const reduced = useReducedMotion();

  return (
    <section id="changelog" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        index="05"
        label="Changelog"
        aside={`${RELEASES.length} releases · since sep 2026`}
        title={
          <>
            What changed, <span className="text-[#8d929a]">and when.</span>
          </>
        }
        lead="Every release ships with the note it came from. The full list lives in the app, not behind a login."
      />

      <Reveal className="mt-10">
        <ul className="border-t border-line">
          {RELEASES.map((release) => {
            const expanded = open === release.version;
            return (
              <li key={release.version} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(expanded ? null : release.version);
                      play("tap");
                    }}
                    aria-expanded={expanded}
                    aria-controls={`release-${release.version}`}
                    className="group flex w-full items-center gap-4 py-5 text-left transition-colors duration-200 hover:text-ink sm:gap-6"
                  >
                    <span className="w-12 shrink-0 font-mono text-[11px] text-accent">v{release.version}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium text-ink">{release.title}</span>
                      <span className="mt-0.5 block font-mono text-[10.5px] text-muted sm:hidden">{release.date}</span>
                    </span>
                    <span className="hidden shrink-0 font-mono text-[10.5px] text-muted sm:block">{release.date}</span>
                    <span className="hidden shrink-0 gap-1.5 sm:flex">
                      {release.tags.map((tag) => (
                        <span key={tag} className="rounded-[4px] border border-line px-1.5 py-0.5 font-mono text-[9.5px] text-muted">
                          {tag}
                        </span>
                      ))}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 ease-out ${expanded ? "rotate-180" : ""}`}
                    >
                      <path d="M4 6.5 8 10.5l4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      id={`release-${release.version}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-5 pb-6 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-6">
                        <span aria-hidden="true" />
                        <div>
                          <p className="max-w-[62ch] text-[13.5px] leading-[1.62] text-body">{release.body}</p>
                          <ul className="mt-3 space-y-1.5">
                            {release.items.map((item) => (
                              <li key={item} className="flex gap-2.5 font-mono text-[11px] text-muted">
                                <span className="text-accent" aria-hidden="true">
                                  ·
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
