"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type SoundName = "switch" | "confirm" | "tap" | "toggle";

const FILES: Record<SoundName, string> = {
  switch: "/sounds/switch-002.mp3",
  confirm: "/sounds/confirmation-001.mp3",
  tap: "/sounds/click-soft.mp3",
  toggle: "/sounds/toggle-002.mp3",
};

const VOLUME = 0.2;
const STORAGE_KEY = "pulsenote:sound";

interface SoundApi {
  enabled: boolean;
  toggle: () => void;
  play: (name: SoundName, force?: boolean) => void;
}

const SoundContext = createContext<SoundApi>({ enabled: false, toggle: () => {}, play: () => {} });

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const cache = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "on") {
      setEnabled(true);
      enabledRef.current = true;
    }
  }, []);

  const play = useCallback((name: SoundName, force = false) => {
    if (!enabledRef.current && !force) return;
    try {
      let audio = cache.current[name];
      if (!audio) {
        audio = new Audio(FILES[name]);
        audio.volume = VOLUME;
        audio.preload = "auto";
        cache.current[name] = audio;
      }
      audio.currentTime = 0;
      void audio.play().catch(() => {});
    } catch {
      /* sound is a courtesy, never a failure */
    }
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    if (next) play("toggle", true);
  }, [play]);

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play]);

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  return useContext(SoundContext);
}
