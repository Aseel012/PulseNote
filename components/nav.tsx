"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV_LINKS, VERSION } from "@/lib/content";
import { useSound } from "@/lib/sound";
import { DownloadButton } from "./ui/download-button";
import { LogoMark } from "./ui/logo";
import { SoundToggle } from "./ui/sound-toggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const { play } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`border-b bg-white/85 backdrop-blur-md transition-colors duration-300 ${
          scrolled || menuOpen ? "border-line" : "border-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a href="#top" className="group flex items-center gap-2.5 rounded-sm">
            <span className="text-ink transition-transform duration-300 ease-out group-hover:scale-[1.06]">
              <LogoMark />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.015em] text-ink">PulseNote</span>
            <span className="ml-0.5 hidden rounded-[5px] border border-line px-1.5 py-[2px] font-mono text-[10px] text-muted sm:inline">
              v{VERSION}
            </span>
            <span className="sr-only">, back to top</span>
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[13.5px] text-body transition-colors duration-200 hover:text-ink"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-[3px] h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SoundToggle />
            <DownloadButton className="hidden sm:block" />
            <button
              type="button"
              onClick={() => {
                setMenuOpen((value) => !value);
                play("tap");
              }}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-[7px] border border-line text-ink transition-colors hover:border-line-strong lg:hidden"
            >
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                {menuOpen ? (
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <path d="M2.5 5.5h11M2.5 10.5h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-line bg-white lg:hidden"
          >
            <nav aria-label="Sections" className="shell flex flex-col py-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line/70 py-3 text-[15px] text-body last:border-b-0 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 pb-2">
                <DownloadButton />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
