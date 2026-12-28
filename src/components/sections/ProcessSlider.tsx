"use client";

import { useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, XCircle } from "lucide-react";
import { PROCESS_STEPS } from "@/data/rankloop";
import { RollText } from "@/components/ui/RollText";
import { scrollToSection } from "@/lib/navigation";

export function ProcessSlider() {
  const [idx, setIdx] = useState(0);
  const active = PROCESS_STEPS[idx];

  return (
    <section id="process" className="rl-shell">
      <div data-reveal className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
              Workflow
            </span>
            <h2 className="rl-h2 mt-4 max-w-2xl">
              Built to close the full AEO loop.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-[12px] text-[#71717a]">
              Step {idx + 1} of {PROCESS_STEPS.length}
            </span>
            <button
              type="button"
              onClick={() => setIdx((p) => (p - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#09090b] transition hover:border-[#09090b]"
              aria-label="Previous step"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((p) => (p + 1) % PROCESS_STEPS.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-[#09090b] transition hover:border-[#09090b]"
              aria-label="Next step"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[24px] border border-[#e4e4e7] bg-[#fafafa] p-7 sm:p-9 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#09090b] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                  {active.step}
                </span>
                <span className="rounded-full border border-[#e4e4e7] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#3f3f46]">
                  {active.badge}
                </span>
              </div>

              <h3 className="rl-h3 mt-6">{active.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-[#52525b]">
                {active.description}
              </p>
            </div>

            <div className="mt-8">
              <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-[#e4e4e7]">
                <div
                  key={idx}
                  className="h-full rounded-full bg-[#09090b] transition-all duration-500"
                  style={{ width: `${((idx + 1) / PROCESS_STEPS.length) * 100}%` }}
                />
              </div>
              <a
                href="#pre-register"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#pre-register", "pre-register-email");
                }}
                className="group rl-btn-dark"
              >
                <RollText>Pre-register Now</RollText>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="flex-1 rounded-[24px] border border-[#e4e4e7] bg-white p-6">
              <div className="flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-wider text-red-600">
                <XCircle className="h-4 w-4" />
                {active.withoutLabel}
              </div>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-[#52525b]">
                {active.withoutText}
              </p>
            </div>

            <div className="flex-1 rounded-[24px] border border-[#d4d4d8] bg-[#fafafa] p-6">
              <div className="flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-wider text-[#09090b]">
                <CheckCircle2 className="h-4 w-4 text-[#09090b]" />
                {active.withLabel}
              </div>
              <p className="mt-3 text-[1.02rem] font-medium leading-relaxed text-[#09090b]">
                {active.withText}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {PROCESS_STEPS.map((st, i) => (
            <button
              key={st.step}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-full border px-4 py-2 text-[0.82rem] font-medium transition ${
                idx === i
                  ? "border-[#09090b] bg-[#09090b] text-white"
                  : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#09090b]"
              }`}
            >
              {st.step}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
