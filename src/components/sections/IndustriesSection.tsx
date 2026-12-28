"use client";

import { useState } from "react";
import {
  Building2,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  Megaphone,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { INDUSTRIES } from "@/data/rankloop";

const ICONS = [
  Building2,
  ShoppingBag,
  Layers,
  ShieldCheck,
  HeartPulse,
  Landmark,
  Home,
  Megaphone,
];

export function IndustriesSection() {
  const [active, setActive] = useState(0);
  const current = INDUSTRIES[active];

  return (
    <section id="industries" className="rl-shell">
      <div data-reveal className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
          Industries
        </span>
        <h2 className="rl-h2 mt-4 max-w-3xl">
          Built for teams across every vertical.
        </h2>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 lg:col-span-6">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ICONS[i] || Building2;
              const isSelected = active === i;
              return (
                <button
                  key={ind.name}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[#09090b] bg-[#09090b] text-white shadow-md"
                      : "border-[#e4e4e7] bg-[#fafafa] text-[#09090b] hover:border-[#a1a1aa] hover:bg-white"
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isSelected ? "bg-white/15 text-white" : "border border-[#e4e4e7] bg-white text-[#09090b]"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-[0.94rem] font-medium">{ind.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="rl-mesh-impact relative overflow-hidden rounded-[24px] p-7 text-white sm:p-8">
              <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-25" />
              <div className="relative z-10">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-200">
                  {current.name} Workflow
                </span>
                <h3 className="mt-4 text-[1.5rem] font-medium leading-snug tracking-tight text-white">
                  {current.headline}
                </h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-zinc-200/90">
                  {current.description}
                </p>
                <div className="mt-6 flex items-baseline gap-2 border-t border-white/15 pt-4">
                  <span className="text-[1.45rem] font-semibold text-white">
                    {current.stat}
                  </span>
                  <span className="text-[0.84rem] text-zinc-300">{current.statSub}</span>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#e4e4e7] bg-[#fafafa] p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                Design Philosophy
              </p>
              <p className="mt-2.5 text-[1.08rem] font-medium leading-snug tracking-tight text-[#09090b]">
                “Visibility tools shouldn’t stop at passive charts. RankLoop is engineered to turn prompt gaps directly into shipped page fixes.”
              </p>
              <p className="mt-3 text-[0.84rem] font-medium text-[#52525b]">
                RankLoop Founding Team · Pre-launch Preview
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
