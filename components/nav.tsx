"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/content";
import { useSound } from "@/lib/sound";
import { DownloadButton } from "./ui/download-button";
import { LogoMark } from "./ui/logo";
import { DirectionFill } from "./ui/direction-fill";
import { SoundToggle } from "./ui/sound-toggle";

// Drawer curve: fast out, settles without overshoot.
const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;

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

  // The drawer owns the screen while it is open: Escape closes it, the page
  // behind it cannot scroll, and growing past the desktop breakpoint closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`relative z-[60] border-b bg-white/10 backdrop-blur-md transition-[border-color,box-shadow] duration-200 ease-out ${
          scrolled || menuOpen
            ? "border-line shadow-[0_1px_2px_rgba(11,12,14,0.05),0_8px_24px_-14px_rgba(11,12,14,0.30)]"
            : "border-transparent shadow-none"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex items-center rounded-sm text-ink">
            <DirectionFill>
              <LogoMark />
              <span className="text-[15px] font-semibold tracking-[-0.015em]">PulseNote</span>
            </DirectionFill>
            <span className="sr-only">, back to top</span>
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[13.5px] text-body transition-colors duration-200 hover:text-ink active:text-ink"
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
              className="press flex h-9 w-9 items-center justify-center rounded-[7px] border border-line text-ink hover:border-line-strong lg:hidden"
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

      {/* Backdrop and drawer sit under the header, so the close control stays in
          the header where it already is. */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.button
            key="backdrop"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="fixed inset-0 z-40 cursor-default bg-ink/25 backdrop-blur-[2px] lg:hidden"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="drawer"
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduced ? { opacity: 0 } : { x: "100%" }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reduced ? 0 : 0.34, ease: DRAWER_EASE }}
            className="fixed inset-y-0 right-0 z-[45] flex w-[86vw] max-w-[320px] flex-col border-l border-line bg-white pt-16 lg:hidden"
          >
            <nav aria-label="Sections" className="flex flex-col px-5 pb-6 pt-2">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={reduced ? false : { opacity: 0, x: 14 }}
                  animate={reduced ? undefined : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: reduced ? 0 : 0.08 + index * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line/70 py-3.5 text-[15px] text-body last:border-b-0 hover:text-ink active:text-ink"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={reduced ? false : { opacity: 0, x: 14 }}
                animate={reduced ? undefined : { opacity: 1, x: 0 }}
                transition={{
                  duration: 0.24,
                  delay: reduced ? 0 : 0.08 + NAV_LINKS.length * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pt-5"
              >
                <DownloadButton />
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
