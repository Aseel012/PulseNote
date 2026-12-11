import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function SectionHead({
  label,
  title,
  lead,
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <div>
      <div className="border-t border-line pt-4">
        <span className="eyebrow">{label}</span>
      </div>
      <Reveal className="mt-8">
        <h2 className="max-w-[26ch] text-balance text-[clamp(1.85rem,4.2vw,3rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
          {title}
        </h2>
        {lead ? <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.62] text-body">{lead}</p> : null}
      </Reveal>
    </div>
  );
}

