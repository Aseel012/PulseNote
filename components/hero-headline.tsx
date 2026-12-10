"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Box = { x: number; y: number; w: number; h: number };

const LINE_ONE = ["Talk", "for", "a", "minute."];
const LINE_TWO = ["Commit", "a"];
const PHRASE = ["clean", "note"];

const HANDLES = [
  "-left-[2.5px] -top-[2.5px]",
  "-right-[2.5px] -top-[2.5px]",
  "-left-[2.5px] -bottom-[2.5px]",
  "-right-[2.5px] -bottom-[2.5px]",
];

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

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

  const geoTransition =
    visible && had.current
      ? `transform 170ms ${EASE}, width 170ms ${EASE}, height 170ms ${EASE}, opacity 110ms linear`
      : visible
        ? "opacity 110ms linear"
        : "opacity 130ms linear";

  return (
    <motion.h1
      ref={host}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={measure}
      onPointerMove={onMove}
      onPointerLeave={() => setVisible(false)}
      className="relative max-w-[15ch] text-[clamp(2.65rem,7.4vw,4.85rem)] font-semibold leading-[0.97] tracking-[-0.042em] text-ink"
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
          <motion.span
            aria-hidden="true"
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-accent sm:-bottom-1.5"
          />
        </span>
        .
      </span>

      <span
        aria-hidden="true"
        style={{
          transform: `translate3d(${geo ? geo.x : 0}px, ${geo ? geo.y : 0}px, 0)`,
          width: geo ? geo.w : 0,
          height: geo ? geo.h : 0,
          opacity: visible ? 1 : 0,
          transition: reduced ? "none" : geoTransition,
        }}
        className="pointer-events-none absolute left-0 top-0 z-20 select-none border border-accent will-change-transform"
      >
        {HANDLES.map((pos) => (
          <span key={pos} className={`absolute h-[5px] w-[5px] border border-accent bg-white ${pos}`} />
        ))}
        {geo ? (
          <span className="num absolute -bottom-[26px] left-0 inline-flex h-[15px] items-center whitespace-nowrap rounded-[3px] border border-accent bg-white px-[3px] text-[9.5px] leading-none tracking-normal text-accent">
            {Math.round(geo.w)} × {Math.round(geo.h)}
          </span>
        ) : null}
      </span>
    </motion.h1>
  );
}
