"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EARLY_ACCESS_PERKS } from "@/data/rankloop";

export function EarlyAccessSection() {
  const [idx, setIdx] = useState(0);
  const item = EARLY_ACCESS_PERKS[idx];

  return (
    <section id="early-access" className="rl-shell">
      <div data-reveal className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
              Early Access
            </span>
            <h2 className="rl-h2 mt-4">Why pre-register before launch</h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-[12px] text-[#71717a]">
              Perk {idx + 1} of {EARLY_ACCESS_PERKS.length}
            </span>
            <button
              type="button"
              onClick={() => setIdx((p) => (p - 1 + EARLY_ACCESS_PERKS.length) % EARLY_ACCESS_PERKS.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#09090b] transition hover:border-[#09090b]"
              aria-label="Previous early access perk"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((p) => (p + 1) % EARLY_ACCESS_PERKS.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#09090b] transition hover:border-[#09090b]"
              aria-label="Next early access perk"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Cobalt Mesh Numeral Panel */}
          <div className="rl-mesh-showcase relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-[24px] p-10 text-center text-white lg:col-span-4">
            <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative z-10 flex flex-col items-center">
              <span className="font-mono text-[4rem] font-semibold leading-none tracking-tight text-white">
                {item.num}
              </span>
              <p className="mt-4 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 font-mono text-[12px] font-semibold backdrop-blur-md">
                {item.perkValue}
              </p>
            </div>
          </div>

          {/* Right Early Access Narrative Card */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#e4e4e7] bg-[#fafafa] p-7 sm:p-10 lg:col-span-8">
            <div>
              <span className="inline-flex rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#3f3f46]">
                {item.badge}
              </span>
              <h3 className="mt-5 text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.25] tracking-[-0.025em] text-[#09090b]">
                {item.headline}
              </h3>
              <p className="mt-4 text-[1rem] leading-relaxed text-[#52525b]">
                {item.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e4e7] pt-5">
              <div>
                <p className="text-[0.8rem] font-medium uppercase tracking-wider text-[#71717a]">
                  {item.perkLabel}
                </p>
                <p className="text-[1rem] font-semibold text-[#09090b]">{item.perkValue}</p>
              </div>
              <div className="flex items-center gap-2">
                {EARLY_ACCESS_PERKS.map((p, i) => (
                  <button
                    key={p.num}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      idx === i ? "w-8 bg-[#09090b]" : "w-2 bg-[#d4d4d8] hover:bg-[#71717a]"
                    }`}
                    aria-label={`Show early access perk ${p.num}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
