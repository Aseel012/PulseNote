import { FOOTER_COLUMNS } from "@/lib/content";
import { DownloadButton } from "./ui/download-button";
import { LogoMark } from "./ui/logo";
import { Reveal } from "./ui/reveal";

export function ClosingCta() {
  return (
    <section className="shell mt-24 sm:mt-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[14px] border border-line bg-mist px-6 py-14 text-center sm:py-20">
          <div className="dot-field pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <p className="label">ready when you are</p>
            <h2 className="mx-auto mt-4 max-w-[22ch] text-balance text-[clamp(1.85rem,4.4vw,2.9rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
              Your next standup writes itself.
            </h2>
            <p className="mx-auto mt-4 max-w-[42ch] text-[14.5px] leading-[1.6] text-body">
              Download it, hold the shortcut once, and read what came out.
            </p>
            <div className="mt-7 flex justify-center">
              <DownloadButton>Download for macOS</DownloadButton>
            </div>
            <p className="mt-4 font-mono text-[10.5px] text-muted">free · 24 MB · no account</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,minmax(0,1fr))]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5 text-ink" aria-label="PulseNote, back to top">
              <LogoMark />
              <span className="text-[15px] font-semibold tracking-[-0.015em]">PulseNote</span>
            </a>
            <p className="mt-3 max-w-[26ch] text-[12.5px] leading-[1.6] text-muted">
              Voice notes, structured into Markdown, on the machine you already own.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="label">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[12.5px] text-body transition-colors duration-200 hover:text-ink"
                    >
                      <span className="h-px w-0 bg-ink transition-all duration-300 ease-out group-hover:w-2" aria-hidden="true" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10.5px] text-muted">© 2026 PulseNote Labs</p>
          <p className="flex items-center gap-2 font-mono text-[10.5px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            all systems local
          </p>
        </div>
      </div>
    </footer>
  );
}
