"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useReducer } from "react";
import { copyReducer, copyText, initialCopyState } from "@/lib/copy";
import { useSound } from "@/lib/sound";

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
  compact = false,
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  compact?: boolean;
}) {
  const [state, dispatch] = useReducer(copyReducer, initialCopyState);
  const { play } = useSound();

  useEffect(() => {
    if (state.status === "idle") return;
    const timer = window.setTimeout(() => dispatch({ type: "reset" }), 1600);
    return () => window.clearTimeout(timer);
  }, [state.status]);

  const copied = state.status === "copied";

  return (
    <motion.button
      type="button"
      layout
      whileTap={{ scale: 0.97 }}
      onClick={async () => {
        const ok = await copyText(text);
        dispatch({ type: "result", ok });
        if (ok) play("confirm");
      }}
      aria-live="polite"
      className={[
        "group relative inline-flex items-center gap-2 overflow-hidden rounded-[7px] border text-[12.5px] font-medium transition-colors duration-200",
        compact ? "h-8 px-2.5" : "h-9 px-3",
        copied
          ? "border-accent-line bg-accent-soft text-accent"
          : "border-line bg-white text-body hover:border-line-strong hover:text-ink",
        className,
      ].join(" ")}
      transition={{ layout: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        <AnimatePresence initial={false} mode="wait">
          {copied ? (
            <motion.svg
              key="check"
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
            >
              <path d="M3 8.5 6.2 11.7 13 4.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          ) : (
            <motion.svg
              key="copy"
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
            >
              <rect x="5.5" y="5.5" width="7" height="7" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10.5 3.5H5.2A1.7 1.7 0 0 0 3.5 5.2v5.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={copied ? "copied" : "idle"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="whitespace-nowrap"
        >
          {copied ? copiedLabel : state.status === "failed" ? "Press ⌘C" : label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

