"use client";

import { useState } from "react";
import { ArrowUpRight, Compass, Layers, SlidersHorizontal } from "lucide-react";
import { SERVICE_CARDS } from "@/data/rankloop";

const CATEGORIES = [
  { key: "All", label: "All Modules", icon: Layers },
  { key: "Track", label: "Track", icon: Compass },
  { key: "Optimize", label: "Optimize", icon: SlidersHorizontal },
  { key: "Automate", label: "Automate", icon: ArrowUpRight },
] as const;

export function ServicesSection() {
  const [cat, setCat] = useState<string>("All");

  const items = cat === "All" ? SERVICE_CARDS : SERVICE_CARDS.filter((c) => c.category === cat);

  return (
    <section id="services" className="rl-shell">
      <div className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
              Platform
            </span>
            <h2 className="rl-h2 mt-4 max-w-2xl">
              Everything inside the v1 workspace
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              const active = cat === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setCat(c.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[0.82rem] font-medium transition ${
                    active
                      ? "border-[#09090b] bg-[#09090b] text-white"
                      : "border-[#e4e4e7] bg-[#fafafa] text-[#3f3f46] hover:border-[#09090b]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((card) => (
            <div
              key={card.step}
              data-reveal
              className="group flex flex-col justify-between rounded-[24px] border border-[#e4e4e7] bg-[#fafafa] p-7 transition-all duration-300 hover:border-[#09090b] hover:bg-white hover:shadow-[0_12px_36px_rgba(9,9,11,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 items-center rounded-full border border-[#e4e4e7] bg-white px-3 text-[11.5px] font-semibold text-[#18181b]">
                    {card.step} · {card.tagline}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[#a1a1aa] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090b]" />
                </div>

                <h3 className="rl-h3 mt-6">{card.title}</h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-[#52525b]">
                  {card.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[#e4e4e7] pt-5">
                {card.badges.map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-white px-3 py-1 text-[0.78rem] font-medium text-[#3f3f46]"
                  >
                    <img src={b.icon} alt={b.label} className="h-3.5 w-3.5 object-contain" />
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
