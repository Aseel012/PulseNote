"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useReducer, useState } from "react";
import { demoReducer, initialDemoState } from "@/lib/demo";
import { renderMarkdown } from "@/lib/markdown";
import { MODES, getMode, type ModeId } from "@/lib/notes";
import { useSound } from "@/lib/sound";
import { CopyButton } from "./ui/copy-button";
import { MarkdownBlock } from "./ui/markdown-block";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";
import { Waveform } from "./ui/waveform";

const LINE_INTERVAL = 820;

export function Demo() {
  const [state, dispatch] = useReducer(demoReducer, initialDemoState);
  const [visibleLines, setVisibleLines] = useState(99);
  const [markdownKey, setMarkdownKey] = useState(0);
  const { play } = useSound();
  const reduced = useReducedMotion();

  const mode = getMode(state.modeId);
  const recording = state.phase === "recording";

  useEffect(() => {
    if (!recording) return;

    setVisibleLines(0);
    const timers = mode.transcript.map((_, index) =>
      window.setTimeout(() => setVisibleLines(index + 1), LINE_INTERVAL * (index + 1) * 0.6),
    );
    const settle = window.setTimeout(
      () => {
        dispatch({ type: "settle" });
        setMarkdownKey((key) => key + 1);
        setVisibleLines(99);
      },
      LINE_INTERVAL * mode.transcript.length * 0.6 + 700,
    );

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(settle);
    };
  }, [recording, mode.transcript]);

  const select = (id: ModeId) => {
    if (id === state.modeId) return;
    dispatch({ type: "select", id });
    play("switch");
  };

  const markdown = renderMarkdown(mode);

  return (
    <section id="demo" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        index="01"
        label="Demo"
        aside="three presets · one recording"
        title={
          <>
            Voice in. <span className="text-[#8d929a]">Markdown out.</span>
          </>
        }
        lead="Same forty seconds of audio, three templates. Switch the preset and watch the structure change; the words stay yours."
      />

      <Reveal className="mt-10">
        <div className="overflow-hidden rounded-[14px] border border-line bg-white shadow-frame">
          <div className="flex flex-col gap-3 border-b border-line p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <div
              role="tablist"
              aria-label="Note preset"
              className="flex gap-1 self-start rounded-[8px] border border-line bg-mist p-1"
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const index = MODES.findIndex((item) => item.id === state.modeId);
                const next = MODES[(index + (event.key === "ArrowRight" ? 1 : MODES.length - 1)) % MODES.length];
                select(next.id);
              }}
            >
              {MODES.map((item) => (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  id={`tab-${item.id}`}
                  aria-selected={state.modeId === item.id}
                  aria-controls="demo-panel"
                  tabIndex={state.modeId === item.id ? 0 : -1}
                  onClick={() => select(item.id)}
                  className={`relative rounded-[6px] px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
                    state.modeId === item.id ? "text-ink" : "text-muted hover:text-body"
                  }`}
                >
                  {state.modeId === item.id ? (
                    <motion.span
                      layoutId="preset-pill"
                      className="absolute inset-0 rounded-[6px] bg-white shadow-[0_1px_2px_rgba(11,12,14,0.07)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: "record" });
                  play("tap");
                }}
                disabled={recording}
                className="inline-flex h-9 items-center gap-2 rounded-[7px] border border-line bg-white px-3 text-[12.5px] font-medium text-body transition-colors duration-200 hover:border-line-strong hover:text-ink disabled:cursor-default disabled:text-muted"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${recording ? "bg-accent" : "bg-ink/30"}`} aria-hidden="true" />
                {recording ? "Recording" : "Play capture"}
              </button>
              <CopyButton text={markdown} label="Copy Markdown" copiedLabel="Copied" />
            </div>
          </div>

          <div role="tabpanel" id="demo-panel" aria-labelledby={`tab-${mode.id}`} className="grid lg:grid-cols-2">
            <div className="flex flex-col p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">transcript</span>
                <span className="font-mono text-[10.5px] text-muted">{mode.duration} · on-device</span>
              </div>
              <Waveform active={recording} className="mt-4" />
              <ul className="mt-5 min-h-[132px] space-y-3.5">
                {mode.transcript.map((line, index) => (
                  <motion.li
                    key={`${mode.id}-${line.at}`}
                    className="flex gap-3"
                    initial={false}
                    animate={{
                      opacity: index < visibleLines ? 1 : 0.15,
                      y: index < visibleLines ? 0 : 3,
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="w-8 shrink-0 pt-[3px] font-mono text-[10px] text-muted">{line.at}</span>
                    <span className="text-[13px] leading-[1.55] text-body">{line.text}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-auto pt-6 font-mono text-[10px] text-muted">audio stays local · kept with the note</p>
            </div>

            <div className="border-t border-line bg-[#fcfcfb] p-5 sm:p-6 lg:border-l lg:border-t-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">markdown</span>
                <span className="font-mono text-[10.5px] text-muted">{mode.words} words</span>
              </div>
              <div className="relative mt-4 min-h-[268px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${mode.id}-${markdownKey}`}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <MarkdownBlock source={markdown} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-4 border-t border-line pt-3 font-mono text-[10.5px] text-muted">{mode.file}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
