"use client";

import { useDownload } from "@/components/download-context";
import { Magnetic } from "./magnetic";

export function DownloadButton({
  children = "Download",
  variant = "primary",
  tier = "free",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "primary" | "outline";
  tier?: "free" | "pro";
  className?: string;
}) {
  const { open } = useDownload();

  return (
    <Magnetic strength={4} className={className}>
      <button
        type="button"
        onClick={() => open(tier)}
        className={`press group inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[9px] px-5 text-[13.5px] font-medium transition-colors duration-200 sm:w-auto ${
          variant === "primary"
            ? "bg-ink text-white hover:bg-[#22252a]"
            : "border border-line bg-white text-ink hover:border-line-strong hover:bg-mist/60"
        }`}
      >
        {children}
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-y-[2px]" aria-hidden="true">
          <path d="M8 3v8M4.6 7.9 8 11.3l3.4-3.4M3.2 13h9.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </Magnetic>
  );
}

