/**
 * A level meter, not a picture: each bar is scaled from the microphone's RMS.
 * Height comes from transform only, so a live meter never touches layout.
 */
export function LiveWaveform({
  levels,
  active = false,
  className = "",
}: {
  levels: number[];
  active?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex h-10 items-center gap-[2px] ${className}`} aria-hidden="true">
      {levels.map((level, index) => (
        <span
          key={index}
          className={`h-full w-[2px] flex-1 origin-center rounded-full ${active ? "bg-accent/60" : "bg-ink/15"}`}
          style={{ transform: `scaleY(${Math.max(0.06, Math.min(1, level)).toFixed(3)})` }}
        />
      ))}
    </div>
  );
}

