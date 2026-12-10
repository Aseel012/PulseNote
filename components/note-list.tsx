"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { DIRECTION_EASE, HIDDEN_AT, OPPOSITE, REVEALED, type Edge } from "@/lib/direction";

const ROW_HEIGHT = 28;

export interface NoteItem {
  name: string;
}

/** The mock's note list. Selection follows the pointer and wipes in from the edge it came from. */
export function NoteList({ notes }: { notes: NoteItem[] }) {
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState<Edge>("bottom");
  const reduced = useReducedMotion();

  return (
    <div className="relative">
      <AnimatePresence initial={false}>
        <motion.span
          key={active}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 rounded-[6px] bg-accent-soft"
          style={{ height: ROW_HEIGHT, top: active * ROW_HEIGHT }}
          initial={reduced ? false : { clipPath: HIDDEN_AT[edge] }}
          animate={{ clipPath: REVEALED }}
          exit={reduced ? { opacity: 0 } : { clipPath: HIDDEN_AT[OPPOSITE[edge]] }}
          transition={{ duration: 0.2, ease: DIRECTION_EASE }}
        />
      </AnimatePresence>
      <ul>
        {notes.map((note, index) => (
          <li
            key={note.name}
            style={{ height: ROW_HEIGHT }}
            onPointerEnter={(event) => {
              if (index === active) return;
              setEdge(index > active ? "top" : "bottom");
              setActive(index);
            }}
            className={`relative z-10 flex cursor-default items-center rounded-[6px] px-2 font-mono text-[10.5px] transition-colors duration-200 ${
              active === index ? "text-accent" : "text-body"
            }`}
          >
            <span className="truncate">{note.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
