"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { DIRECTION_EASE, HIDDEN_AT, OPPOSITE, REVEALED, edgeFromPointer, type Edge } from "@/lib/direction";

/**
 * A duplicate of the children in the accent colour, wiped in from the edge the
 * pointer entered and wiped out toward the opposite edge. No layout, no scale.
 */
export function DirectionFill({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [edge, setEdge] = useState<Edge>("left");
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  return (
    <span
      className={`relative inline-flex ${className}`}
      onPointerEnter={(event) => {
        setEdge(edgeFromPointer(event, event.currentTarget.getBoundingClientRect()));
        setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      <AnimatePresence initial={false}>
        {hovered && !reduced ? (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center gap-2.5 text-accent"
            initial={{ clipPath: HIDDEN_AT[edge] }}
            animate={{ clipPath: REVEALED }}
            exit={{ clipPath: HIDDEN_AT[OPPOSITE[edge]] }}
            transition={{ duration: 0.34, ease: DIRECTION_EASE }}
          >
            {children}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
