"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PLANS } from "@/lib/content";
import { useSound } from "@/lib/sound";
import { DownloadButton } from "./ui/download-button";
import { Reveal } from "./ui/reveal";
import { SectionHead } from "./ui/section-head";

type Cycle = "monthly" | "yearly";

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
        <div
          className="inline-flex gap-1 rounded-[8px] border border-line bg-mist p-1"
          role="group"
          aria-label="Billing period"
        >
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setCycle(option);
                play("tap");
              }}
              aria-pressed={cycle === option}
              className={`relative rounded-[6px] px-3 py-1.5 text-[12.5px] font-medium capitalize transition-colors duration-200 ${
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
          return (
            <Reveal key={plan.id} delay={index * 0.05}>
              <div
                className={`flex h-full flex-col rounded-[12px] border p-6 ${
                  pro ? "border-accent-line bg-white shadow-frame" : "border-line bg-white"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[15px] font-medium text-ink">{plan.name}</h3>
                  {pro ? (
                    <span className="rounded-[5px] border border-accent-line bg-accent-soft px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent">
                      recommended
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[12.5px] text-muted">{plan.pitch}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="num pb-1.5 text-[18px] leading-none text-muted" aria-hidden="true">
                    $
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={`${plan.id}-${cycle}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="num text-[44px] font-medium leading-none tracking-[-0.02em] text-ink"
                    >
                      {plan.price[cycle].replace("$", "")}
                    </motion.span>
                  </AnimatePresence>
                  <span className="pb-1 font-mono text-[10.5px] text-muted">
                    {plan.price[cycle] === "$0" ? plan.cadence : "/ month"}
                  </span>
                </div>
                <p className="mt-1.5 h-4 font-mono text-[10px] text-muted">
                  {pro && cycle === "yearly" ? "billed $72 a year" : pro ? "billed monthly" : "no expiry"}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {plan.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[13px] leading-[1.5] text-body">
                      <span className="mt-[7px] h-px w-2.5 shrink-0 bg-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <DownloadButton tier={pro ? "pro" : "free"} variant={pro ? "primary" : "outline"} className="w-full [&>button]:w-full">
                    {plan.cta}
                  </DownloadButton>
                  <p className="mt-3 font-mono text-[10px] text-muted">
                    {pro ? (cycle === "yearly" ? "Billed $72 a year. Cancel in the app." : "Billed monthly. Cancel in the app.") : plan.note}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
