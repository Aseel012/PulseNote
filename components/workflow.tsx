"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { WORKFLOW } from "@/lib/content";
import { MODES, getMode, type ModeId } from "@/lib/notes";
import { clock, presetTranscript, structureTranscript } from "@/lib/capture";
import { renderMarkdown, renderNote } from "@/lib/markdown";
import { useSound } from "@/lib/sound";
import { CopyButton } from "./ui/copy-button";
import { LiveWaveform } from "./ui/live-waveform";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

const BARS = 36;
const IDLE_LEVELS = Array.from({ length: BARS }, () => 0.06);

type Status = "idle" | "starting" | "recording" | "done";

/** Minimal shape of the browser recognizer, which TypeScript does not ship. */
interface Recognizer {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

function recognitionCtor(): (new () => Recognizer) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognizer; webkitSpeechRecognition?: new () => Recognizer };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function CaptureSpecimen({ template }: { template: ModeId }) {
  const [status, setStatus] = useState<Status>("idle");
  const [ms, setMs] = useState(0);
  const [levels, setLevels] = useState<number[]>(IDLE_LEVELS);
  const [said, setSaid] = useState("");
  const [interim, setInterim] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [speechReady, setSpeechReady] = useState<boolean | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const secondRef = useRef(-1);
  const recRef = useRef<Recognizer | null>(null);
  const finalRef = useRef("");
  const interimRef = useRef("");
  const statusRef = useRef<Status>("idle");
  const templateRef = useRef(template);
  const { play } = useSound();

  statusRef.current = status;
  templateRef.current = template;

  useEffect(() => {
    setSpeechReady(Boolean(recognitionCtor()));
  }, []);

  const fallback = useCallback((message: string) => {
    const mode = getMode(templateRef.current);
    finalRef.current = presetTranscript(mode.id);
    interimRef.current = "";
    setSaid(finalRef.current);
    setInterim("");
    setMarkdown(renderMarkdown(mode));
    setNote(message);
    setStatus("done");
  }, []);

  const stopRecognition = useCallback(() => {
    const rec = recRef.current;
    recRef.current = null;
    if (!rec) return;
    rec.onresult = null;
    rec.onerror = null;
    rec.onend = null;
    try {
      rec.stop();
    } catch {
      /* already stopped */
    }
  }, []);

  const startRecognition = useCallback(() => {
    const Ctor = recognitionCtor();
    if (!Ctor) {
      setNote("This browser has no live speech recognition, so the words cannot stream. The mic level and timer above are real.");
      return;
    }
    try {
      const rec = new Ctor();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";
      rec.onresult = (event) => {
        let nextFinal = finalRef.current;
        let nextInterim = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result[0]?.transcript?.trim() ?? "";
          if (!text) continue;
          if (result.isFinal) nextFinal = `${nextFinal} ${text}`.trim();
          else nextInterim = `${nextInterim} ${text}`.trim();
        }
        finalRef.current = nextFinal;
        interimRef.current = nextInterim;
        setSaid(nextFinal);
        setInterim(nextInterim);
      };
      rec.onerror = (event) => {
        const code = event?.error ?? "unknown";
        setNote(
          code === "not-allowed" || code === "service-not-allowed"
            ? "Speech recognition is blocked here. The mic level and timer are still live; the example words are used when you release."
            : `Speech recognition stopped (${code}). The mic level and timer are still live.`,
        );
      };
      rec.onend = () => {
        if (statusRef.current === "recording") setNote((current) => current ?? "Speech recognition paused. Release to finish.");
      };
      rec.start();
      recRef.current = rec;
    } catch {
      setNote("Speech recognition could not start in this browser. The mic level and timer are still live.");
    }
  }, []);

  const tick = useCallback(() => {
    const analyser = analyserRef.current;
    if (analyser) {
      const data = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i += 1) {
        const value = (data[i] - 128) / 128;
        sum += value * value;
      }
      const level = Math.min(1, Math.sqrt(sum / data.length) * 5.2);
      setLevels((previous) => [...previous.slice(1), level]);
    }
    const elapsed = performance.now() - startRef.current;
    const second = Math.floor(elapsed / 1000);
    if (second !== secondRef.current) {
      secondRef.current = second;
      setMs(elapsed);
    }
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const stop = useCallback(() => {
    if (statusRef.current !== "recording") return;
    cancelAnimationFrame(rafRef.current);
    stopRecognition();
    setStatus("done");
    setLevels(IDLE_LEVELS);
    const text = `${finalRef.current} ${interimRef.current}`.trim();
    const mode = getMode(templateRef.current);
    if (text) {
      const structured = structureTranscript(text, mode);
      setSaid(text);
      setInterim("");
      setMarkdown(structured ? renderNote(structured) : renderMarkdown(mode));
      setNote(null);
      return;
    }
    fallback(
      recognitionCtor()
        ? "No words came through. Check the mic is not muted; this is the recorded example."
        : "No live transcription in this browser, so this is the recorded example. The mic level and timer above were real.",
    );
  }, [fallback, stopRecognition]);

  const start = useCallback(async () => {
    if (statusRef.current === "recording" || statusRef.current === "starting") return;
    setMarkdown(null);
    setNote(null);
    setSaid("");
    setInterim("");
    setMs(0);
    setLevels(IDLE_LEVELS);
    setStatus("starting");
    play("tap");

    let stream = streamRef.current;
    if (!stream) {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error("no-media");
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
      } catch (error) {
        setStatus("idle");
        const name = error instanceof DOMException ? error.name : "";
        fallback(
          name === "NotAllowedError" || name === "SecurityError"
            ? "Microphone blocked. Allow it in the address bar, then hold again. This is the recorded example."
            : "No microphone available here. This is the recorded example.",
        );
        return;
      }
    }

    try {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        const ctx = ctxRef.current ?? new Ctx();
        ctxRef.current = ctx;
        if (ctx.state === "suspended") await ctx.resume();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.6;
        source.connect(analyser);
        analyserRef.current = analyser;
      }
    } catch {
      setNote("The microphone opened but its level could not be read. The timer and transcript are still live.");
    }

    startRef.current = performance.now();
    secondRef.current = -1;
    setStatus("recording");
    startRecognition();
    rafRef.current = requestAnimationFrame(tick);
  }, [fallback, play, startRecognition, tick]);

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      stopRecognition();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      void ctxRef.current?.close();
    },
    [stopRecognition],
  );

  const recording = status === "recording";
  const busy = status === "starting";
  const label = recording ? "Release to stop" : busy ? "Opening the mic…" : markdown ? "Hold to record again" : "Hold to record";

  return (
    <div className="rounded-[10px] bg-mist p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="label">capture</span>
        <span className={`font-mono text-[10.5px] ${recording ? "text-accent" : "text-muted"}`}>
          {recording ? `rec ${clock(ms)}` : busy ? "asking for mic" : markdown ? "structured" : "ready"}
        </span>
      </div>

      {markdown ? (
        <div className="mt-4 rounded-[7px] bg-white p-3">
          <pre className="max-h-[128px] overflow-hidden whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.7] text-body">
            {markdown}
          </pre>
        </div>
      ) : (
        <LiveWaveform levels={levels} active={recording} className="mt-4" />
      )}

      {recording || said || interim ? (
        <p className="mt-3 min-h-[18px] text-[12px] leading-[1.55] text-body">
          {said}
          {said && interim ? " " : ""}
          <span className="text-muted">{interim}</span>
          {!said && !interim ? <span className="text-muted">Listening…</span> : null}
        </p>
      ) : (
        <p className="mt-3 min-h-[18px] text-[12px] leading-[1.55] text-muted">
          {speechReady === false ? "Hold to capture audio. This browser has no live speech recognition." : "Hold the button and speak."}
        </p>
      )}

      <button
        type="button"
        onPointerDown={() => void start()}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onKeyDown={(event) => {
          if (event.key !== " " && event.key !== "Enter") return;
          event.preventDefault();
          if (!event.repeat) void start();
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") stop();
        }}
        aria-pressed={recording}
        className={`mt-4 inline-flex h-9 w-full select-none items-center justify-center gap-2 rounded-[7px] border text-[12.5px] font-medium transition-colors duration-200 ${
          recording ? "border-accent-line bg-accent-soft text-accent" : "border-line bg-white text-body hover:border-line-strong hover:text-ink"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${recording ? "bg-accent" : "bg-ink/30"}`} aria-hidden="true" />
        {label}
      </button>

      {markdown ? (
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-muted">→ {template}.md</span>
          <CopyButton text={markdown} compact />
        </div>
      ) : null}

      {note ? <p className="mt-2.5 text-[11.5px] leading-[1.5] text-muted">{note}</p> : null}
    </div>
  );
}

function StructureSpecimen({ template, onTemplate }: { template: ModeId; onTemplate: (id: ModeId) => void }) {
  const mode = getMode(template);
  const { play } = useSound();

  return (
    <div className="rounded-[10px] bg-mist p-4">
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
              onTemplate(item.id);
              play("tap");
            }}
            aria-pressed={template === item.id}
            className={`rounded-[6px] px-2 py-1 font-mono text-[10.5px] transition duration-200 active:scale-[0.97] ${
              template === item.id ? "bg-accent-soft text-accent" : "text-muted hover:bg-white hover:text-body"
            }`}
          >
            {item.id}.md
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-[7px] bg-white p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={template}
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
      : "~/vault/work/standup/2026-12-10.md";

  return (
    <div className="rounded-[10px] bg-mist p-4">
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
              className={`rounded-[6px] px-2 py-1 font-mono text-[10.5px] capitalize transition duration-200 active:scale-[0.97] ${
                target === item ? "bg-accent-soft text-accent" : "text-muted hover:bg-white hover:text-body"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-[7px] bg-white p-3">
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
        <CopyButton text={snippet} compact />
      </div>
    </div>
  );
}

export function Workflow() {
  const [template, setTemplate] = useState<ModeId>(MODES[0].id);

  return (
    <section id="workflow" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        label="Workflow"
        title={
          <>
            Three steps. <span className="text-[#8d929a]">No meeting.</span>
          </>
        }
        lead="A note is a file, a template is a file, and the destination is a folder you already have. Nothing here needs a login."
      />

      <div className="mt-10 space-y-0">
        {WORKFLOW.map((step, index) => (
          <Reveal key={step.id} delay={index * 0.04}>
            <div className="grid gap-6 border-t border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] md:gap-14 md:py-10">
              <div>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink sm:text-[21px]">{step.title}</h3>
                <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.62] text-body">{step.body}</p>
              </div>
              {step.id === "capture" ? (
                <CaptureSpecimen template={template} />
              ) : step.id === "structure" ? (
                <StructureSpecimen template={template} onTemplate={setTemplate} />
              ) : (
                <SyncSpecimen />
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

