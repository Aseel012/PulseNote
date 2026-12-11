"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Box = { x: number; y: number; w: number; h: number };

const LINE_ONE = ["Talk", "for", "a", "minute."];
const LINE_TWO = ["Commit", "a"];
const PHRASE = ["clean", "note"];

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const ZERO: Box = { x: 0, y: 0, w: 0, h: 0 };
const CORNERS = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
] as const;

// translate + scale from a 1px anchor: the frame changes position and size
// without a single layout property, and a 1px edge stays a 1px edge because
// only its length is scaled.
const place = (x: number, y: number, sx = 1, sy = 1) => `translate3d(${x}px, ${y}px, 0) scale(${sx}, ${sy})`;

const EDGE = "absolute left-0 top-0 h-px w-px origin-top-left bg-accent will-change-transform";
const HANDLE = "absolute left-0 top-0 h-[5px] w-[5px] border border-accent bg-white will-change-transform";
const CHIP =
  "num absolute left-0 top-0 inline-flex h-[15px] w-[54px] items-center justify-center whitespace-nowrap rounded-[3px] border border-accent bg-white text-[9.5px] leading-none tracking-normal text-accent will-change-transform";

export function HeroHeadline() {
  const reduced = useReducedMotion();
  const host = useRef<HTMLHeadingElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const rects = useRef<DOMRect[]>([]);
  const had = useRef(false);

  const [geo, setGeo] = useState<Box | null>(null);
  const [visible, setVisible] = useState(false);

  const setWord = (i: number) => (el: HTMLSpanElement | null) => {
    words.current[i] = el;
  };

  const measure = () => {
    rects.current = words.current.map((el) => (el ? el.getBoundingClientRect() : (null as unknown as DOMRect)));
  };

  useEffect(() => {
    if (!visible) return;
    const clear = () => setVisible(false);
    window.addEventListener("scroll", clear, { passive: true });
    window.addEventListener("resize", clear);
    return () => {
      window.removeEventListener("scroll", clear);
      window.removeEventListener("resize", clear);
    };
  }, [visible]);

  const onMove = (e: React.PointerEvent<HTMLHeadingElement>) => {
    if (e.pointerType === "touch") return;
    const el = host.current;
    if (!el) return;
    if (!rects.current.length) measure();
    let hit = -1;
    for (let i = 0; i < rects.current.length; i++) {
      const r = rects.current[i];
      if (!r) continue;
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top - 3 && e.clientY <= r.bottom + 3) {
        hit = i;
        break;
      }
    }
    if (hit < 0) {
      setVisible(false);
      return;
    }
    const hr = el.getBoundingClientRect();
    const r = rects.current[hit];
    const next = { x: Math.round(r.left - hr.left), y: Math.round(r.top - hr.top), w: Math.round(r.width), h: Math.round(r.height) };
    if (geo && Math.abs(geo.x - next.x) < 0.5 && Math.abs(geo.y - next.y) < 0.5 && Math.abs(geo.w - next.w) < 0.5) {
      setVisible(true);
      return;
    }
    had.current = geo !== null;
    setGeo(next);
    setVisible(true);
  };

  const frame = geo ?? ZERO;
  // Geometry is set in one commit; only transform and opacity are eased. The
  // first appearance after a fresh measure just fades in where it lands.
  const moveTransition = reduced ? "none" : visible && had.current ? `transform 200ms ${EASE}` : "none";
  const fadeTransition = reduced ? "none" : visible ? "opacity 110ms linear" : "opacity 130ms linear";

  const edges = [
    { key: "top", x: frame.x, y: frame.y, sx: frame.w, sy: 1 },
    { key: "bottom", x: frame.x, y: frame.y + frame.h - 1, sx: frame.w, sy: 1 },
    { key: "left", x: frame.x, y: frame.y, sx: 1, sy: frame.h },
    { key: "right", x: frame.x + frame.w - 1, y: frame.y, sx: 1, sy: frame.h },
  ];

  const corners = CORNERS.map(([cx, cy]) => [frame.x + cx * frame.w, frame.y + cy * frame.h] as const);

  return (
    <motion.h1
      ref={host}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={measure}
      onPointerMove={onMove}
      onPointerLeave={() => setVisible(false)}
      className="relative max-w-[15ch] text-[clamp(1.7rem,8.5vw,2.6rem)] font-semibold leading-[0.92] tracking-[-0.028em] text-ink sm:text-[clamp(2.6rem,6.5vw,4.3rem)]"
    >
      {LINE_ONE.map((word, i) => (
        <span key={word}>
          <span ref={setWord(i)} className="inline-block">
            {word}
          </span>
          {i < LINE_ONE.length - 1 ? " " : null}
        </span>
      ))}
      <span className="block text-[#8d929a] sm:whitespace-nowrap">
        {LINE_TWO.map((word, i) => (
          <span key={word}>
            <span ref={setWord(LINE_ONE.length + i)} className="inline-block">
              {word}
            </span>{" "}
          </span>
        ))}
        <span className="relative inline-block">
          {PHRASE.map((word, i) => (
            <span key={word}>
              <span ref={setWord(LINE_ONE.length + LINE_TWO.length + i)} className="inline-block">
                {word}
              </span>
              {i < PHRASE.length - 1 ? " " : null}
            </span>
          ))}
          .
          <motion.span
            aria-hidden="true"
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-accent sm:-bottom-1.5"
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 select-none"
        style={{ opacity: visible ? 1 : 0, transition: fadeTransition }}
      >
        {edges.map((edge) => (
          <span key={edge.key} className={EDGE} style={{ transform: place(edge.x, edge.y, edge.sx, edge.sy), transition: moveTransition }} />
        ))}
        {corners.map(([x, y], i) => (
          <span key={i} className={HANDLE} style={{ transform: place(x - 2.5, y - 2.5), transition: moveTransition }} />
        ))}
        <span className={CHIP} style={{ transform: place(frame.x, frame.y + frame.h + 11), transition: moveTransition }}>
          {Math.round(frame.w)} × {Math.round(frame.h)}
        </span>
      </span>
    </motion.h1>
  );
}

