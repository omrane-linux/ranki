"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { RollText } from "@/components/ui/RollText";
import { useWaitlistSubmit } from "@/hooks/useWaitlistSubmit";
import { scrollToSection } from "@/lib/navigation";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState<{
    email: string;
    alreadyRegistered: boolean;
  } | null>(null);
  const { submitting, error, submit } = useWaitlistSubmit();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submit({ email, source: "cta" });
    if (!res?.email) return;

    setDone({
      email: res.email,
      alreadyRegistered: Boolean(res.alreadyRegistered),
    });
    setEmail("");
  };

  return (
    <section className="rl-shell">
      <div className="rl-mesh-cta relative overflow-hidden rounded-[28px] border border-white/15 px-6 py-20 text-center text-white shadow-[0_24px_64px_rgba(4,5,28,0.3)] sm:px-12 sm:py-28">
        <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-30" />

        <svg
          aria-hidden="true"
          viewBox="0 0 420 260"
          fill="none"
          className="pointer-events-none absolute left-1/2 top-4 h-[210px] w-[340px] -translate-x-1/2 opacity-20 sm:h-[260px] sm:w-[420px]"
        >
          <path d="M110 210C110 138 155 90 210 90C265 90 310 138 310 210" stroke="#ffffff" strokeWidth="26" strokeLinecap="round" />
          <path d="M158 210C158 168 182 140 210 140C238 140 262 168 262 210" stroke="#bfdbfe" strokeWidth="18" strokeLinecap="round" />
        </svg>

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#7fd4f2]" />
            <span className="text-[0.82rem] font-medium text-white">Pre-Registration Open</span>
          </div>

          <h2 className="mt-7 text-[clamp(2.4rem,5.4vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-x-4 sm:whitespace-nowrap">
              <span>Reserve</span>
              <span
                aria-hidden="true"
                className="inline-flex h-[42px] w-[72px] shrink-0 items-center justify-center gap-1 rounded-full border border-white/30 bg-white/18 px-2.5 backdrop-blur-md sm:h-[58px] sm:w-[96px]"
              >
                <span className="h-3.5 w-2 rounded-full bg-white/60 sm:w-2.5" />
                <span className="h-6 w-2 rounded-full bg-white/85 sm:w-2.5" />
                <span className="h-8 w-2 rounded-full bg-[#7fd4f2] sm:w-2.5" />
              </span>
              <span>your spot</span>
            </span>
            <br />
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-x-4 sm:whitespace-nowrap">
              <span>for AI</span>
              <span
                aria-hidden="true"
                className="rl-inline-orb h-[42px] w-[42px] shrink-0 border border-white/30 sm:h-[58px] sm:w-[58px]"
              >
                <svg viewBox="0 0 28 28" fill="none" className="h-5 w-5 sm:h-7 sm:w-7">
                  <path
                    d="M8.5 18.5C6.567 18.5 5 16.933 5 15V13C5 11.067 6.567 9.5 8.5 9.5H12.5C14.433 9.5 16 11.067 16 13"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19.5 9.5C21.433 9.5 23 11.067 23 13V15C23 16.933 21.433 18.5 19.5 18.5H15.5C13.567 18.5 12 16.933 12 15"
                    stroke="#bfdbfe"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span>visibility beta</span>
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-zinc-200">
            Enter your email to join the RankLoop early-access waitlist across all 5 core AI engines.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-lg flex-col gap-2 rounded-3xl border border-white/25 bg-white/12 p-1.5 backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email address to pre-register"
              required
              className="h-11 flex-1 rounded-full bg-transparent px-4 text-[0.95rem] text-white placeholder:text-zinc-300/75 focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="group rl-btn-light h-11 shrink-0 py-0 px-6 disabled:opacity-60"
            >
              <RollText>{submitting ? "Saving..." : "Pre-register"}</RollText>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {error && <p className="mt-3 text-[0.84rem] text-red-200">{error}</p>}

          {done && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-950/50 px-4 py-1.5 text-[0.84rem] font-medium text-emerald-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>
                {done.alreadyRegistered ? (
                  <>
                    <strong>{done.email}</strong> is already on the waitlist.
                  </>
                ) : (
                  <>
                    Added <strong>{done.email}</strong> to the waitlist.
                  </>
                )}
              </span>
            </div>
          )}

          <div className="mt-6">
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#pricing");
              }}
              className="group rl-btn-glass"
            >
              <RollText>View Planned Pricing</RollText>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
