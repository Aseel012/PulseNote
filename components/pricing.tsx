"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PLANS } from "@/lib/content";
import { useSound } from "@/lib/sound";
import { DownloadButton } from "./ui/download-button";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

type Cycle = "monthly" | "yearly";

type Cell = boolean | string;

const MATRIX: { label: string; free: Cell; pro: Cell }[] = [
  { label: "On-device transcription", free: true, pro: true },
  { label: "Unlimited notes", free: true, pro: true },
  { label: "No account needed", free: true, pro: true },
  { label: "Built-in templates: standup, bug, decision", free: true, pro: true },
  { label: "Custom templates and front matter", free: false, pro: true },
  { label: "CLI and global shortcut", free: true, pro: true },
  { label: "Markdown and clipboard export", free: true, pro: true },
  { label: "Git commits and Obsidian sync", free: false, pro: true },
  { label: "Audio kept beside each note", free: false, pro: true },
  { label: "Machines", free: "1 machine", pro: "Every machine" },
  { label: "Priority fixes", free: false, pro: true },
];

function Tick() {
  return (
    <span className="inline-flex items-center justify-center text-accent">
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M3.2 8.4 6.4 11.6 12.8 4.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only">Included</span>
    </span>
  );
}

function CellValue({ value }: { value: Cell }) {
  if (value === true) return <Tick />;
  if (value === false) return <span className="text-muted">–</span>;
  return <span className="text-[12.5px] text-body">{value}</span>;
}

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const { play } = useSound();

  return (
    <section id="pricing" className="shell mt-24 scroll-mt-24 sm:mt-32">
      <SectionHead
        label="Pricing"
        title={
          <>
            Two plans. <span className="text-[#8d929a]">No seats, no sales call.</span>
          </>
        }
        lead="You are one person with a laptop. The price should look like it."
      />

      <Reveal className="mt-8">
        <div className="inline-flex gap-1 rounded-[8px] border border-line bg-mist p-1" role="group" aria-label="Billing period">
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setCycle(option);
                play("tap");
              }}
              aria-pressed={cycle === option}
              className={`press relative rounded-[6px] px-3 py-1.5 text-[12.5px] font-medium capitalize ${
                cycle === option ? "text-ink" : "text-muted hover:text-body"
              }`}
            >
              {cycle === option ? (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-[6px] bg-white shadow-[0_1px_2px_rgba(11,12,14,0.07)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              <span className="relative">
                {option}
                {option === "yearly" ? <span className="ml-1.5 font-mono text-[9.5px] text-accent">−25%</span> : null}
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {PLANS.map((plan, index) => {
          const pro = plan.id === "pro";
          const amount = plan.price[cycle].replace("$", "");
          // Only show a struck price where one really existed: the monthly rate
          // behind the yearly discount. Free never had a former price.
          const former = pro && cycle === "yearly" ? plan.price.monthly.replace("$", "") : null;
          const terms = pro
            ? cycle === "yearly"
              ? "Billed $72 a year. Cancel in the app."
              : "Billed monthly. Cancel in the app."
            : "Free forever. No card, no account.";
          return (
            <Reveal key={plan.id} delay={index * 0.05}>
              <div className={`lift flex h-full flex-col rounded-[14px] border border-line p-6 sm:p-8 ${pro ? "bg-mist" : "bg-white"}`}>
                <h3 className="text-[17px] font-medium tracking-[-0.01em] text-ink">{plan.name}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-muted">{plan.pitch}</p>

                <div className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  {former ? (
                    <span className="num text-[20px] font-medium leading-none text-muted/70 line-through" aria-hidden="true">
                      ${former}
                    </span>
                  ) : null}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={`${plan.id}-${cycle}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="num text-[40px] font-medium leading-none tracking-[-0.02em] text-ink"
                    >
                      ${amount}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[13px] text-muted">{plan.price[cycle] === "$0" ? plan.cadence : "/ month"}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.5] text-muted">{terms}</p>

                <div className="mt-6">
                  <DownloadButton tier={pro ? "pro" : "free"} variant={pro ? "primary" : "outline"} className="w-full [&>button]:w-full">
                    {plan.cta}
                  </DownloadButton>
                </div>

                <ul className="mt-7 border-t border-line">
                  {plan.points.map((point) => (
                    <li key={point} className="border-b border-line py-3 text-[13px] leading-[1.5] text-body">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-4">
        <div className="overflow-hidden rounded-[14px] border border-line">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">What each plan includes</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-3.5 text-[12px] font-medium text-muted sm:px-6">
                  Feature
                </th>
                <th scope="col" className="w-[26%] px-3 py-3.5 text-center text-[12px] font-medium text-muted sm:px-4">
                  Free
                </th>
                <th scope="col" className="w-[26%] px-3 py-3.5 text-center text-[12px] font-medium text-muted sm:px-4">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody>
              {MATRIX.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-5 py-3.5 text-left text-[13px] font-normal leading-[1.45] text-body sm:px-6">
                    {row.label}
                  </th>
                  <td className="px-3 py-3.5 text-center sm:px-4">
                    <CellValue value={row.free} />
                  </td>
                  <td className="px-3 py-3.5 text-center sm:px-4">
                    <CellValue value={row.pro} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}

