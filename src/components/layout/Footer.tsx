"use client";

import { ChevronUp, Mail, MapPin } from "lucide-react";
import { RankLoopLogo } from "@/components/ui/RankLoopLogo";
import { RollText } from "@/components/ui/RollText";

const FOOTER_NAV = [
  { label: "About", href: "#about" },
  { label: "Platform", href: "#services" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Early Access", href: "#early-access" },
  { label: "FAQs", href: "#faqs" },
];

const FOOTER_PLATFORM = [
  { label: "AI Rank Tracker", href: "#dashboard", view: "overview" },
  { label: "Citations & Sources", href: "#dashboard", view: "citations" },
  { label: "Website Autopilot", href: "#dashboard", view: "autopilot" },
  { label: "MCP Server", href: "#dashboard", view: "mcp" },
];

const FOOTER_SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/omrxne" },
];

function navigateSection(e: React.MouseEvent, href: string, workspaceView?: string) {
  e.preventDefault();
  if (workspaceView) {
    window.dispatchEvent(new CustomEvent("rankloop:workspace-view", { detail: workspaceView }));
  }
  window.dispatchEvent(new CustomEvent("rankloop:scroll-to", { detail: href }));
}

export function Footer() {
  const scrollToTop = () => {
    window.dispatchEvent(new CustomEvent("rankloop:scroll-to", { detail: "#top" }));
  };

  return (
    <div id="footer" className="rl-shell pb-5">
      <footer className="rl-footer-dark relative overflow-hidden rounded-[28px] border border-white/10 text-white shadow-[0_24px_60px_rgba(9,9,11,0.22)]">
        <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative z-10 px-6 pt-14 pb-10 sm:px-10 sm:pt-18 sm:pb-12 xl:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            {/* Left Brand Block */}
            <div className="lg:col-span-4">
              <RankLoopLogo variant="light" />
              <p className="mt-5 max-w-xs text-[0.94rem] leading-relaxed text-zinc-400">
                Track how 5 leading AI engines recommend your brand, surface cited sources, and ship automated page fixes. Launching soon for early registrants.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="text-[0.8rem] font-medium text-zinc-200">
                  In active development · Waitlist open
                </span>
              </div>
            </div>

            {/* Right Contact + Link Columns */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[minmax(256px,1.45fr)_minmax(0,0.85fr)_minmax(0,1fr)] md:gap-x-6 lg:col-span-8 xl:gap-x-10">
              <div className="col-span-2 md:col-span-1">
                <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Contact
                </p>
                <div className="space-y-3 text-[0.84rem] text-zinc-300 xl:text-[0.88rem]">
                  <a
                    href="mailto:omrane@marketing.loopwave.me"
                    className="group flex items-center gap-2.5 transition hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-zinc-400" />
                    <RollText className="whitespace-nowrap">omrane@marketing.loopwave.me</RollText>
                  </a>
                  <p className="flex items-start gap-2.5 pt-1 text-[0.86rem] leading-relaxed text-zinc-400">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                    <span>Mumbai, Maharashtra</span>
                  </p>
                </div>
              </div>

              <div className="min-w-0">
                <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Navigation
                </p>
                <ul className="space-y-2.5">
                  {FOOTER_NAV.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => navigateSection(e, item.href)}
                        className="group inline-flex text-[0.9rem] font-medium text-zinc-300 transition hover:text-white"
                      >
                        <RollText>{item.label}</RollText>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-8">
                <div>
                  <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    Platform
                  </p>
                  <ul className="space-y-2.5">
                    {FOOTER_PLATFORM.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={(e) => navigateSection(e, item.href, item.view)}
                          className="group inline-flex text-[0.9rem] font-medium text-zinc-300 transition hover:text-white"
                        >
                          <RollText>{item.label}</RollText>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    Socials
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {FOOTER_SOCIALS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex text-[0.86rem] text-zinc-400 transition hover:text-white"
                      >
                        <RollText>{s.label}</RollText>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-[0.84rem] text-zinc-400 sm:flex-row sm:items-center">
            <p>© 2026 RankLoop. All rights reserved.</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[0.84rem] font-medium text-zinc-200 transition hover:bg-white/12 hover:text-white"
            >
              <span>Back to Top</span>
              <ChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
