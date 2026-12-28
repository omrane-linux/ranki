import { ArrowUpRight, TrendingUp } from "lucide-react";
import { AI_ENGINES } from "@/data/rankloop";

export function AboutSection() {
  return (
    <section id="about" className="rl-shell">
      <div data-reveal className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
          About RankLoop
        </div>

        <h2 className="rl-h2 mt-5 max-w-4xl">
          RankLoop is an AI visibility workspace built to help brands earn the answer.
        </h2>

        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Narrative + Pre-Launch Build Status Card (No G2 / No 20k) */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="text-[1.35rem] font-medium leading-snug tracking-tight text-[#09090b]">
                Designed for the complete AEO loop across 5 core AI platforms.
              </h3>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[#52525b]">
                Ask Perplexity, ChatGPT, Gemini, Claude, and Google AI Mode the exact buying questions your customers ask on the same day. RankLoop shows why competitors get cited, prepares the fixes, and ships updates via Autopilot every week.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] p-5">
              <p className="text-[1.45rem] font-semibold leading-none tracking-tight text-[#09090b]">
                Beta
              </p>
              <div className="h-10 w-px bg-[#e4e4e7]" />
              <div>
                <p className="text-[0.88rem] font-semibold text-[#09090b]">
                  In active development
                </p>
                <p className="mt-0.5 text-[0.82rem] text-[#52525b]">
                  Pre-registration open · First beta waves rolling out soon
                </p>
              </div>
            </div>
          </div>

          {/* Right Framed Visual with 5-Engine Sample Matrix + Fresh Metric Pills */}
          <div className="relative lg:col-span-7">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[24px] border border-[#e4e4e7] bg-gradient-to-br from-[#0a1147] via-[#132a8a] to-[#09090b] p-6 text-white sm:p-8">
              <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-30" />

              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-200">
                    5-engine sample snapshot
                  </span>
                  <span className="inline-flex items-center gap-1 text-[0.82rem] font-medium text-zinc-200">
                    Weekly AEO loop <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Clean 5-Engine Cards */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {AI_ENGINES.map((engine) => (
                    <div
                      key={engine.name}
                      className="rounded-xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={engine.icon}
                          alt={engine.name}
                          className="h-5 w-5 rounded-md bg-white object-contain p-0.5"
                        />
                        <span className="truncate text-[0.78rem] font-medium text-white/85">
                          {engine.short}
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-baseline justify-between">
                        <p className="font-mono text-[1.2rem] font-semibold text-white">
                          {engine.score}%
                        </p>
                        <span className="font-mono text-[0.72rem] text-emerald-300">
                          {engine.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Floating Dual Stat Pills with New Numbers */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/95 p-4 text-[#09090b] shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4e4e7] bg-[#fafafa] text-[#09090b]">
                        <TrendingUp className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[0.75rem] font-medium text-[#71717a]">Sample Score</p>
                        <p className="text-[1.25rem] font-semibold leading-tight">62.0%</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                      +14.2 pts
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/95 p-4 text-[#09090b] shadow-lg backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#09090b] font-mono text-[12px] font-semibold text-white">
                        48
                      </span>
                      <div>
                        <p className="text-[0.75rem] font-medium text-[#71717a]">Site Checks</p>
                        <p className="text-[1.25rem] font-semibold leading-tight">Weekly</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#e4e4e7] bg-[#fafafa] px-2.5 py-1 text-[11px] font-semibold text-[#18181b]">
                      Autopilot
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
