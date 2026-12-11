const BARS = 44;
const PLAYHEAD = 26;
const PLAYHEAD_PCT = (PLAYHEAD / (BARS - 1)) * 100;

const HEIGHTS = Array.from({ length: BARS }, (_, index) => {
  const wave = Math.abs(Math.sin(index * 0.55) * 0.6 + Math.sin(index * 1.9) * 0.4);
  return 0.22 + wave * 0.78;
});

export function Waveform({ active = false, className = "" }: { active?: boolean; className?: string }) {
  return (
    <div className={`relative flex h-10 items-center gap-[2px] ${className}`} aria-hidden="true">
      {HEIGHTS.map((height, index) => (
        <span
          key={index}
          className={`w-[2px] flex-1 rounded-full ${index > PLAYHEAD ? "bg-ink/12" : active ? "bg-accent/55" : "bg-ink/15"}`}
          style={{ height: `${Math.round(height * 100)}%` }}
        />
      ))}
      <span className="absolute inset-y-0 w-px bg-ink/45" style={{ left: `${PLAYHEAD_PCT}%` }} />
    </div>
  );
}

