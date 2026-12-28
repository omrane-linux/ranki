"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AI_ENGINES, LAUNCH_CAPABILITIES } from "@/data/rankloop";

const CITATION_DOMAINS = [
  { domain: "reddit.com", share: 21.6, urls: "36 threads", icon: "/images/marks/reddit.png" },
  { domain: "g2.com", share: 15.4, urls: "24 reviews", icon: "/images/marks/g2.png" },
  { domain: "trustpilot.com", share: 11.2, urls: "15 pages", icon: "/images/marks/trustpilot.png" },
  { domain: "capterra.com", share: 8.9, urls: "11 listings", icon: "/images/marks/capterra.png" },
  { domain: "github.com", share: 6.4, urls: "9 repos", icon: "/images/marks/website.png" },
];

const AUDIT_CATEGORIES = [
  { label: "Crawling & llms.txt", passed: 14, total: 14, note: "Bot access, sitemaps, canonicals" },
  { label: "Schema & JSON-LD", passed: 10, total: 12, note: "Product, FAQ, Organization markup" },
  { label: "Direct Answer Structure", passed: 9, total: 12, note: "Entity clarity & summary blocks" },
  { label: "Trust & Author Proof", passed: 7, total: 10, note: "Dates, policies, author signals" },
];

const MCP_ENDPOINTS = [
  { tool: "get_visibility", latency: "48ms", desc: "Return weekly score & rank across all 5 AI engines" },
  { tool: "list_citations", latency: "62ms", desc: "Group cited answer URLs by root domain & prompt" },
  { tool: "get_audit_issues", latency: "54ms", desc: "Fetch failing schema, crawler, or llms.txt checks" },
  { tool: "publish_diff", latency: "92ms", desc: "Push approved page updates to CMS or GitHub" },
];

function ModuleVisual({ id }: { id: string }) {
  if (id === "prompts") {
    return (
      <div className="my-4">
        <div className="mb-3 flex items-center justify-between text-[0.76rem] text-zinc-300">
          <span>Prompt Mention Rate by Engine</span>
          <span className="font-medium text-white">Avg baseline: 62.0%</span>
        </div>

        <svg viewBox="0 0 440 215" className="block w-full">
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = 180 - (tick / 100) * 145;
            return (
              <g key={tick}>
                <line x1="36" x2="424" y1={y} y2={y} stroke="rgba(255,255,255,0.09)" strokeDasharray="3 3" />
                <text x="30" y={y + 3.5} textAnchor="end" className="fill-zinc-400 font-mono text-[9.5px]">
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* 62% avg benchmark line */}
          <line x1="36" x2="424" y1={180 - 0.62 * 145} y2={180 - 0.62 * 145} stroke="rgba(255,255,255,0.45)" strokeWidth="1" strokeDasharray="4 4" opacity="0.65" />

          {AI_ENGINES.map((eng, idx) => {
            const barW = 44;
            const gap = 74;
            const x = 54 + idx * gap;
            const h = (eng.score / 100) * 145;
            const y = 180 - h;
            return (
              <g key={eng.name}>
                <rect x={x} y={y} width={barW} height={h} rx="8" fill="url(#barGrad)" />
                <text x={x + barW / 2} y={y - 7} textAnchor="middle" className="fill-white font-mono text-[10.5px] font-semibold">
                  {eng.score}%
                </text>
                <text x={x + barW / 2} y={198} textAnchor="middle" className="fill-zinc-300 text-[10px] font-medium">
                  {eng.short}
                </text>
              </g>
            );
          })}

          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2559ed" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (id === "citations") {
    return (
      <div className="my-4 space-y-2.5">
        <div className="mb-2 flex items-center justify-between text-[0.76rem] text-zinc-300">
          <span>Sample Cited Domain Distribution</span>
          <span className="font-medium text-white">95 URLs mapped</span>
        </div>
        {CITATION_DOMAINS.map((item) => (
          <div key={item.domain} className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[0.82rem]">
              <div className="flex items-center gap-2.5">
                <img src={item.icon} alt={item.domain} className="h-4.5 w-4.5 rounded bg-white object-contain p-0.5" />
                <span className="font-medium text-white">{item.domain}</span>
                <span className="text-[11px] text-zinc-400">{item.urls}</span>
              </div>
              <span className="font-semibold text-white">{item.share}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-white/80"
                style={{ width: `${Math.min(100, item.share * 3.8)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === "autopilot") {
    return (
      <div className="my-4 space-y-3">
        <div className="mb-2 flex items-center justify-between text-[0.76rem] text-zinc-300">
          <span>48 Weekly Checks by Category</span>
          <span className="font-medium text-white">40 / 48 passing</span>
        </div>
        {AUDIT_CATEGORIES.map((cat) => {
          const pct = Math.round((cat.passed / cat.total) * 100);
          return (
            <div key={cat.label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="flex items-center justify-between gap-2 text-[0.84rem]">
                <div>
                  <p className="font-medium text-white">{cat.label}</p>
                  <p className="text-[0.74rem] text-zinc-400">{cat.note}</p>
                </div>
                <span className="shrink-0 text-[0.82rem] font-semibold text-white">
                  {cat.passed} / {cat.total}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-white/80"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="my-4 space-y-2.5">
      <div className="mb-2 flex items-center justify-between text-[0.76rem] text-zinc-300">
        <span>MCP Tool Registry Preview</span>
        <span className="font-medium text-white">HTTP Transport · JSON</span>
      </div>
      {MCP_ENDPOINTS.map((ep) => (
        <div key={ep.tool} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
          <div>
            <p className="font-mono text-[0.82rem] font-semibold text-white">{ep.tool}()</p>
            <p className="mt-0.5 text-[0.76rem] text-zinc-300">{ep.desc}</p>
          </div>
          <span className="shrink-0 rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-mono text-[10.5px] text-white">
            {ep.latency}
          </span>
        </div>
      ))}
    </div>
  );
}

export function RoadmapSection() {
  const [idx, setIdx] = useState(0);
  const slide = LAUNCH_CAPABILITIES[idx];

  return (
    <section id="roadmap" className="rl-shell">
      <div className="rl-mesh-impact relative overflow-hidden rounded-[28px] border border-white/15 px-6 py-14 text-white shadow-[0_24px_64px_rgba(2,3,18,0.28)] sm:px-12 sm:py-20 lg:px-16">
        <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[0.8rem] font-medium text-zinc-200">
                Launch Blueprint
              </span>
              <h2 className="mt-4 max-w-xl text-[clamp(2rem,3.8vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.036em] text-white">
                What unlocks when RankLoop launches
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIdx((p) => (p - 1 + LAUNCH_CAPABILITIES.length) % LAUNCH_CAPABILITIES.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition hover:bg-white/18"
                aria-label="Previous capability"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => setIdx((p) => (p + 1) % LAUNCH_CAPABILITIES.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition hover:bg-white/18"
                aria-label="Next capability"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left Architecture Card */}
            <div className="flex flex-col justify-between rounded-[24px] border border-white/15 bg-white/8 p-7 backdrop-blur-md lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-300">
                  {slide.module}
                </p>
                <h3 className="mt-2 text-[1.4rem] font-medium text-white">{slide.title}</h3>
                <p className="text-[0.82rem] text-zinc-300">{slide.subtitle}</p>

                <p className="mt-7 text-[0.86rem] font-medium text-zinc-200">{slide.metricLabel}</p>
                <p className="mt-1.5 text-[clamp(3.2rem,6vw,4.8rem)] font-medium leading-none tracking-[-0.04em] text-white">
                  {slide.number}
                  <span className="text-zinc-300">{slide.suffix}</span>
                </p>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-zinc-200/90">{slide.summary}</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/12 pt-5">
                {slide.subStats.map((st) => (
                  <div key={st.label}>
                    <p className="text-[0.76rem] text-zinc-400">{st.label}</p>
                    <p className="mt-1 text-[1.1rem] font-semibold text-white">
                      {st.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Module-Specific Visual Card */}
            <div className="flex flex-col justify-between rounded-[24px] border border-white/15 bg-[#040921]/75 p-7 backdrop-blur-md lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-300">
                  Module {idx + 1} of {LAUNCH_CAPABILITIES.length} · Interactive architecture
                </p>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                  5 AI engines
                </span>
              </div>

              <ModuleVisual id={slide.id} />

              <div className="flex flex-wrap gap-2">
                {slide.highlights.map((h, i) => (
                  <span
                    key={h}
                    className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-[0.78rem] text-zinc-200"
                  >
                    <strong className="mr-1.5 text-white">{i + 1}</strong>
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {LAUNCH_CAPABILITIES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIdx(i)}
                className="group text-left"
              >
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className={`h-full rounded-full bg-white transition-all duration-300 ${
                      idx === i ? "w-full" : "w-0 group-hover:w-1/3"
                    }`}
                  />
                </div>
                <p
                  className={`mt-2 truncate text-[0.8rem] font-medium transition ${
                    idx === i ? "text-white" : "text-white/55 group-hover:text-white/80"
                  }`}
                >
                  {i + 1}. {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
