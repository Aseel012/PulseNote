export function LogoMark({ className = "", accent = "#2444e5" }: { className?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`h-[18px] w-[18px] ${className}`} aria-hidden="true">
      <rect x="2" y="9.5" width="2" height="5" rx="1" fill="currentColor" />
      <rect x="6" y="6" width="2" height="12" rx="1" fill="currentColor" />
      <rect x="10" y="3" width="2" height="18" rx="1" fill="currentColor" />
      <rect x="14" y="7" width="2" height="10" rx="1" fill={accent} />
      <rect x="18" y="10" width="2" height="4" rx="1" fill="currentColor" />
    </svg>
  );
}
