"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Hero illustration: voice in on the left sheet, structured Markdown out on the
 * right one. Isometric, thin strokes, page palette, one accent. Decorative.
 *
 * `compact` is the phone drawing: fewer bars and one text line, drawn with
 * heavier strokes so it still reads at 300px instead of turning to mush.
 */
const BARS: [number, number, number][] = [
  [124.9, 102.5, 92.5],
  [131.8, 106.5, 88.5],
  [138.7, 110.5, 84.5],
  [145.7, 114.5, 99.5],
  [152.6, 118.5, 88.5],
  [159.5, 122.5, 100.5],
  [166.5, 126.5, 114.5],
  [173.4, 130.5, 106.5],
  [180.3, 134.5, 117.5],
  [187.2, 138.5, 129.5],
  [194.2, 142.5, 121.5],
  [201.1, 146.5, 132.5],
];

const MD_LINES = ["M308.1 118L368.8 153", "M296 125L375.7 171", "M283.9 132L330.7 159"];

export function IsoHero({ className = "", variant = "full" }: { className?: string; variant?: "full" | "compact" }) {
  const reduced = useReducedMotion();
  const compact = variant === "compact";
  const bars = compact ? BARS.filter((_, index) => index % 2 === 0) : BARS;
  const lines = compact ? MD_LINES.slice(0, 1) : MD_LINES;
  const edge = compact ? 1.4 : 1;

  return (
    <motion.div
      className={className}
      animate={reduced ? undefined : { y: [0, -6, 0] }}
      transition={reduced ? undefined : { duration: 9, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        viewBox="60 55 380 175"
        fill="none"
        aria-hidden="true"
        className="w-full"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <motion.g
          animate={reduced ? undefined : { y: [0, 2.5, 0] }}
          transition={reduced ? undefined : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon points="252.2,133 177.7,176 177.7,183 252.2,140" fill="#faf9f7" stroke="#d7d6d1" strokeWidth={edge} />
          <polygon points="75.5,117 177.7,176 177.7,183 75.5,124" fill="#f4f3f0" stroke="#d7d6d1" strokeWidth={edge} />
          <polygon points="150,74 252.2,133 177.7,176 75.5,117" fill="#ffffff" stroke="#d7d6d1" strokeWidth={edge} />
          <g stroke="#2444e5" strokeWidth={compact ? 2.4 : 1.8}>
            {bars.map(([x, top, bottom]) => (
              <line key={x} x1={x} y1={top} x2={x} y2={bottom} />
            ))}
          </g>
        </motion.g>

        <motion.g
          animate={reduced ? undefined : { y: [0, -3, 0] }}
          transition={reduced ? undefined : { duration: 11, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon points="424.2,155 349.7,198 349.7,205 424.2,162" fill="#faf9f7" stroke="#d7d6d1" strokeWidth={edge} />
          <polygon points="247.5,139 349.7,198 349.7,205 247.5,146" fill="#f4f3f0" stroke="#d7d6d1" strokeWidth={edge} />
          <polygon points="322,96 424.2,155 349.7,198 247.5,139" fill="#ffffff" stroke="#d7d6d1" strokeWidth={edge} />
          <g stroke="#cfcdc7" strokeWidth={compact ? 1.6 : 1.4}>
            {lines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <path d="M320.3 111L394.7 154" stroke="#0b0c0e" strokeWidth={compact ? 2.2 : 1.8} />
        </motion.g>
      </svg>
    </motion.div>
  );
}

