"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AI_ENGINES } from "@/data/rankloop";
import { RollText } from "@/components/ui/RollText";
import { useWaitlistSubmit } from "@/hooks/useWaitlistSubmit";
import { scrollToSection } from "@/lib/navigation";

export function HeroSection() {
  const [email, setEmail] = useState("");
  const [registered, setRegistered] = useState<{
    email: string;
    alreadyRegistered: boolean;
  } | null>(null);
  const { submitting, error, submit } = useWaitlistSubmit();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submit({ email, source: "hero" });
    if (!res?.email) return;

    setRegistered({
      email: res.email,
      alreadyRegistered: Boolean(res.alreadyRegistered),
    });
    setEmail("");
  };

  return (
    <section id="pre-register" className="rl-shell">
      <div className="rl-card rl-dot-grid relative overflow-hidden px-5 py-16 text-center sm:px-10 sm:py-24 lg:py-28">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 260"
          fill="none"
          className="pointer-events-none absolute left-1/2 top-4 h-[210px] w-[340px] -translate-x-1/2 opacity-55 sm:top-6 sm:h-[260px] sm:w-[420px]"
        >
          <path d="M110 210C110 138 155 90 210 90C265 90 310 138 310 210" stroke="#e4e4e7" strokeWidth="26" strokeLinecap="round" />
          <path d="M158 210C158 168 182 140 210 140C238 140 262 168 262 210" stroke="#f1f5f9" strokeWidth="18" strokeLinecap="round" />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 65% 58% at 50% 45%, rgba(255,255,255,0.68), transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1.5 shadow-[0_4px_14px_rgba(9,9,11,0.05)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#09090b] ring-4 ring-[#09090b]/10" />
            <span className="text-[0.82rem] font-medium text-[#18181b]">
              Early Access · Waitlist Open
            </span>
          </div>

          <h1 data-hero-stagger className="rl-h1 mt-7 sm:mt-8">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-x-5 sm:whitespace-nowrap">
              <span>Rank</span>
              <span
                aria-hidden="true"
                className="rl-inline-pill h-[44px] w-[76px] shrink-0 px-2 sm:h-[68px] sm:w-[116px] sm:px-3"
              >
                <span className="flex h-full w-full items-center justify-center gap-1 py-2">
                  <span className="h-1/2 w-2 rounded-full bg-[#93c5fd] sm:w-2.5" />
                  <span className="h-3/4 w-2 rounded-full bg-[#3b82f6] sm:w-2.5" />
                  <span className="h-full w-2 rounded-full bg-[#2559ed] sm:w-2.5" />
                  <span className="h-4/5 w-2 rounded-full bg-[#1e3a8a] sm:w-2.5" />
                </span>
              </span>
              <span>your brand</span>
            </span>
            <br />
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-x-5 sm:whitespace-nowrap">
              <span>in AI</span>
              <span
                aria-hidden="true"
                className="rl-inline-orb h-[44px] w-[44px] shrink-0 sm:h-[68px] sm:w-[68px]"
              >
                <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6 sm:h-9 sm:w-9">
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
              <span>answers</span>
            </span>
          </h1>

          <p
            data-hero-stagger
            className="mx-auto mt-6 max-w-2xl text-[1rem] leading-relaxed text-[#52525b] sm:mt-7 sm:text-[1.12rem]"
          >
            See where your brand ranks in AI answers, what that costs you in revenue, and how to win it back. Pre-register for early access.
          </p>

          <div data-hero-stagger className="mx-auto mt-8 max-w-xl sm:mt-9">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-2 rounded-3xl border border-[#d4d4d8] bg-white p-1.5 shadow-[0_12px_32px_rgba(9,9,11,0.08)] sm:flex-row sm:items-center sm:rounded-full"
            >
              <input
                id="pre-register-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Email address for early access pre-registration"
                required
                className="h-11 flex-1 rounded-full bg-transparent px-4 text-[0.95rem] text-[#09090b] placeholder:text-[#a1a1aa] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="group rl-btn-dark h-11 shrink-0 py-0 px-6 disabled:opacity-60"
              >
                <RollText>{submitting ? "Saving..." : "Pre-register"}</RollText>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {error && (
              <p className="mt-3 text-[0.83rem] font-medium text-red-600">{error}</p>
            )}

            {registered ? (
              <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[0.84rem] font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>
                  {registered.alreadyRegistered ? (
                    <>
                      <strong>{registered.email}</strong> is already registered for early access.
                    </>
                  ) : (
                    <>
                      Pre-registered <strong>{registered.email}</strong>. Invite waves are rolling out soon.
                    </>
                  )}
                </span>
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[0.82rem] text-[#71717a]">
                <span>Email only · No credit card required</span>
                <span className="text-[#d4d4d8]">|</span>
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#pricing");
                  }}
                  className="font-medium text-[#09090b] underline decoration-[#d4d4d8] underline-offset-4 hover:decoration-[#09090b]"
                >
                  View planned pricing
                </a>
              </div>
            )}
          </div>

          <div
            data-hero-stagger
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            <div className="flex -space-x-1.5">
              {AI_ENGINES.map((engine) => (
                <img
                  key={engine.name}
                  src={engine.icon}
                  alt={engine.name}
                  title={engine.name}
                  className="h-6.5 w-6.5 rounded-full border border-white bg-white object-contain p-0.5 shadow-xs"
                />
              ))}
            </div>
            <span className="text-[0.82rem] font-medium text-[#71717a]">
              Supporting <strong className="text-[#09090b]">5 core AI engines</strong> at launch
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
