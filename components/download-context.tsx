"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useSound } from "@/lib/sound";
import { DownloadDialog } from "./download-dialog";

type Tier = "free" | "pro";

const DownloadContext = createContext<{ open: (tier?: Tier) => void }>({ open: () => {} });

export function DownloadProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; tier: Tier }>({ open: false, tier: "free" });
  const { play } = useSound();

  const open = useCallback(
    (tier: Tier = "free") => {
      setState({ open: true, tier });
      play("tap");
    },
    [play],
  );

  const value = useMemo(() => ({ open }), [open]);

  return (
    <DownloadContext.Provider value={value}>
      {children}
      <DownloadDialog open={state.open} tier={state.tier} onClose={() => setState((current) => ({ ...current, open: false }))} />
    </DownloadContext.Provider>
  );
}

export function useDownload() {
  return useContext(DownloadContext);
}
