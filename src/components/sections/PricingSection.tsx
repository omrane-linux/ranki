"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CheckCircle2, X } from "lucide-react";
import { PRICING_PLANS } from "@/data/rankloop";
import { RollText } from "@/components/ui/RollText";
import { cn } from "@/lib/utils";
import { useWaitlistSubmit } from "@/hooks/useWaitlistSubmit";
import { scrollToSection } from "@/lib/navigation";

function formatUsd(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function splitMetric(allowance: string, meta: string) {
  const spaceIdx = allowance.indexOf(" ");
  const runsCount = spaceIdx > 0 ? allowance.slice(0, spaceIdx) : allowance;
  const runsLabel = spaceIdx > 0 ? allowance.slice(spaceIdx + 1) : "runs/mo";
  const [brands = meta, seats = "Workspace access"] = meta.split(" · ");
  return { runsCount, runsLabel, brands, seats };
}

export function PricingSection() {
  const [yearly, setYearly] = useState(true);
  const [activePlanId, setActivePlanId] = useState<string | null>(null);
  const [planEmail, setPlanEmail] = useState("");
  const [reserved, setReserved] = useState<{
    plan: string;
    email: string;
    alreadyRegistered: boolean;
  } | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const {
    submitting: planSubmitting,
    error: planError,
    setError: setPlanError,
    submit: submitPlanWaitlist,
  } = useWaitlistSubmit();

  const openPlanSignup = (id: string) => {
    setActivePlanId(id);
    setPlanEmail("");
    setPlanError(null);
  };

  useEffect(() => {
    if (activePlanId) {
      inputRefs.current[activePlanId]?.focus();
    }
  }, [activePlanId]);

  const closePlanSignup = () => {
    setActivePlanId(null);
    setPlanEmail("");
    setPlanError(null);
  };

  const handlePlanSubmit = async (e: React.FormEvent, planName: string) => {
    e.preventDefault();
    const res = await submitPlanWaitlist({
      email: planEmail,
      source: "pricing",
      plan: planName,
      billingCycle: yearly ? "yearly" : "monthly",
      invalidMessage: "Enter a valid email address.",
    });
    if (!res?.email) return;

    setReserved({
      plan: planName,
      email: res.email,
      alreadyRegistered: Boolean(res.alreadyRegistered),
    });
    setActivePlanId(null);
    setPlanEmail("");
  };

  const jumpToHeroSignup = () => {
    scrollToSection("#pre-register", "pre-register-email");
  };

  return (
    <section id="pricing" className="rl-shell">
      <div className="rl-card px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1 text-[0.8rem] font-medium text-[#52525b]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#09090b]" />
              Planned Launch Pricing
            </span>
            <h2 className="rl-h2 mt-4 max-w-2xl">
              Transparent plans when we launch.
            </h2>
            <p className="mt-3 max-w-xl text-[0.98rem] text-[#52525b]">
              All 5 core AI engines included on every tier. Pre-register now to lock early founding rates before billing opens.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing interval"
            className="inline-flex items-center rounded-full border border-[#e4e4e7] bg-[#f4f4f5] p-1 shadow-[inset_0_1px_2px_rgba(9,9,11,0.05)]"
          >
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-4 py-2 text-[0.84rem] font-medium transition-all duration-200",
                !yearly
                  ? "bg-[#09090b] text-white shadow-[0_2px_8px_rgba(9,9,11,0.18)]"
                  : "text-[#71717a] hover:text-[#09090b]"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.84rem] font-medium transition-all duration-200",
                yearly
                  ? "bg-[#09090b] text-white shadow-[0_2px_8px_rgba(9,9,11,0.18)]"
                  : "text-[#71717a] hover:text-[#09090b]"
              )}
            >
              <span>Yearly</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-tight transition-colors",
                  yearly ? "bg-white/18 text-white" : "bg-white text-[#18181b] shadow-2xs"
                )}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {reserved && (
          <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-[0.88rem] font-medium text-emerald-900">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
              <span>
                {reserved.alreadyRegistered ? (
                  <>
                    <strong>{reserved.email}</strong> is already registered on the waitlist (selected tier noted: <strong>{reserved.plan}</strong>).
                  </>
                ) : (
                  <>
                    Reserved the <strong>{reserved.plan}</strong> founding rate for <strong>{reserved.email}</strong>. Invite waves roll out soon.
                  </>
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReserved(null)}
              className="rounded-full p-1 text-emerald-700 hover:bg-emerald-100"
              aria-label="Dismiss confirmation"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_PLANS.map((plan, index) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const isEditing = activePlanId === plan.id;
            const specs = splitMetric(plan.allowance, plan.meta);
            const tierCode = `0${index + 1}`;

            return (
              <div
                key={plan.id}
                data-reveal
                className={cn(
                  "relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 transition-all duration-300",
                  plan.dark
                    ? "border-white/12 bg-gradient-to-b from-[#18181b] via-[#111115] to-[#09090b] text-white shadow-[0_24px_54px_rgba(9,9,11,0.28)]"
                    : "border-[#e4e4e7] bg-[#fafafa] hover:-translate-y-1 hover:border-[#d4d4d8] hover:bg-white hover:shadow-[0_18px_42px_rgba(9,9,11,0.06)]",
                  isEditing && !plan.dark && "border-[#09090b]/30 bg-white shadow-[0_18px_42px_rgba(9,9,11,0.07)]",
                  isEditing && plan.dark && "border-white/30"
                )}
              >
                {plan.dark && (
                  <>
                    <div className="rl-dot-grid-light pointer-events-none absolute inset-0 opacity-25" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-white/[0.07] blur-3xl"
                    />
                  </>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex h-6 shrink-0 items-center rounded-md px-1.5 text-[11px] font-semibold tabular-nums",
                          plan.dark ? "bg-white/10 text-zinc-300" : "bg-[#f4f4f5] text-[#71717a]"
                        )}
                      >
                        {tierCode}
                      </span>
                      <h3 className={cn("whitespace-nowrap text-[1.06rem] font-semibold tracking-[-0.02em]", plan.dark ? "text-white" : "text-[#09090b]")}>
                        {plan.name}
                      </h3>
                    </div>
                    {plan.dark && (
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/8 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.04em] text-zinc-200">
                        Custom Domain
                      </span>
                    )}
                  </div>

                  <p className={cn("mt-2.5 min-h-[40px] text-[0.84rem] leading-relaxed", plan.dark ? "text-zinc-400" : "text-[#52525b]")}>
                    {plan.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span
                      className={cn(
                        "text-[2.85rem] font-medium leading-none tracking-[-0.045em] tabular-nums",
                        plan.dark ? "text-white" : "text-[#09090b]"
                      )}
                    >
                      ${price}
                    </span>
                    <span className={cn("text-[0.84rem] font-medium", plan.dark ? "text-zinc-400" : "text-[#71717a]")}>
                      / mo
                    </span>
                  </div>

                  <p className={cn("mt-2 text-[0.78rem] font-medium tabular-nums", plan.dark ? "text-zinc-300" : "text-[#52525b]")}>
                    {yearly ? `$${formatUsd(plan.yearlyTotal)} billed yearly · save $${plan.save}` : "Billed monthly · cancel anytime"}
                  </p>

                  {/* Structured 2-cell allowance bar */}
                  <div
                    className={cn(
                      "mt-5 grid grid-cols-2 divide-x rounded-2xl border",
                      plan.dark
                        ? "divide-white/10 border-white/12 bg-white/[0.04]"
                        : "divide-[#e4e4e7] border-[#e4e4e7] bg-white shadow-[0_1px_2px_rgba(9,9,11,0.03)]"
                    )}
                  >
                    <div className="px-3.5 py-2.5">
                      <p className={cn("text-[0.84rem] font-semibold tabular-nums", plan.dark ? "text-white" : "text-[#09090b]")}>
                        {specs.runsCount}
                      </p>
                      <p className={cn("text-[0.71rem]", plan.dark ? "text-zinc-400" : "text-[#71717a]")}>
                        {specs.runsLabel}
                      </p>
                    </div>
                    <div className="px-3.5 py-2.5">
                      <p className={cn("text-[0.84rem] font-semibold tabular-nums", plan.dark ? "text-white" : "text-[#09090b]")}>
                        {specs.brands}
                      </p>
                      <p className={cn("text-[0.71rem]", plan.dark ? "text-zinc-400" : "text-[#71717a]")}>
                        {specs.seats}
                      </p>
                    </div>
                  </div>

                  <div className={cn("my-5 h-px", plan.dark ? "bg-white/10" : "bg-[#e4e4e7]/80")} />

                  <p className={cn("text-[0.75rem] font-semibold uppercase tracking-[0.06em]", plan.dark ? "text-zinc-400" : "text-[#71717a]")}>
                    Included at launch
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className={cn(
                          "flex items-start gap-2.5 text-[0.83rem] leading-snug",
                          plan.dark ? "text-zinc-200" : "text-[#3f3f46]"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border",
                            plan.dark
                              ? "border-white/15 bg-white/10 text-white"
                              : "border-[#d4d4d8] bg-white text-[#09090b]"
                          )}
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Smooth cross-morph between Pre-register button and single unified capsule form */}
                <div className="relative z-10 mt-7">
                  <div className="relative min-h-[50px]">
                    <button
                      type="button"
                      onClick={() => openPlanSignup(plan.id)}
                      tabIndex={isEditing ? -1 : 0}
                      aria-hidden={isEditing}
                      className={cn(
                        "group h-[50px] w-full transition-all duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                        plan.dark ? "rl-btn-light" : "rl-btn-dark",
                        isEditing
                          ? "pointer-events-none scale-[0.95] opacity-0 blur-[2px]"
                          : "scale-100 opacity-100 blur-0"
                      )}
                    >
                      <RollText>Pre-register</RollText>
                    </button>

                    <form
                      onSubmit={(e) => handlePlanSubmit(e, plan.name)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") closePlanSignup();
                      }}
                      noValidate
                      aria-hidden={!isEditing}
                      className={cn(
                        "absolute inset-x-0 top-0 transition-all duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isEditing
                          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                          : "pointer-events-none translate-y-1.5 scale-[0.94] opacity-0"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-[50px] w-full items-center gap-1 rounded-full border p-1.5 transition-all duration-300",
                          plan.dark
                            ? "border-white/25 bg-white/10 shadow-[0_10px_28px_rgba(0,0,0,0.35)] focus-within:border-white/50 focus-within:bg-white/[0.14]"
                            : "border-[#d4d4d8] bg-white shadow-[0_8px_24px_rgba(9,9,11,0.08)] focus-within:border-[#71717a] focus-within:shadow-[0_10px_28px_rgba(9,9,11,0.12)]"
                        )}
                      >
                        <input
                          ref={(el) => {
                            inputRefs.current[plan.id] = el;
                          }}
                          type="email"
                          value={planEmail}
                          disabled={!isEditing}
                          tabIndex={isEditing ? 0 : -1}
                          onChange={(e) => setPlanEmail(e.target.value)}
                          placeholder="you@company.com"
                          aria-label={`Email for ${plan.name} pre-registration`}
                          className={cn(
                            "h-full min-w-0 flex-1 bg-transparent pl-3 pr-1 text-[0.83rem] focus:outline-none",
                            plan.dark
                              ? "text-white placeholder:text-zinc-400"
                              : "text-[#09090b] placeholder:text-[#a1a1aa]"
                          )}
                        />
                        <button
                          type="button"
                          disabled={!isEditing}
                          tabIndex={isEditing ? 0 : -1}
                          onClick={closePlanSignup}
                          aria-label={`Cancel ${plan.name} pre-registration`}
                          title="Close"
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            plan.dark
                              ? "text-zinc-400 hover:bg-white/15 hover:text-white"
                              : "text-[#a1a1aa] hover:bg-[#f4f4f5] hover:text-[#09090b]",
                            isEditing ? "scale-100 opacity-100 delay-75" : "scale-75 opacity-0"
                          )}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="submit"
                          disabled={!isEditing || planSubmitting}
                          tabIndex={isEditing ? 0 : -1}
                          aria-label={`Submit ${plan.name} pre-registration`}
                          className={cn(
                            "group/send inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:opacity-60",
                            plan.dark
                              ? "bg-white text-[#09090b] hover:bg-zinc-200"
                              : "bg-[#09090b] text-white hover:bg-[#27272a]",
                            isEditing ? "scale-100 opacity-100 delay-100" : "scale-50 opacity-0"
                          )}
                        >
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/send:translate-x-0.5" />
                        </button>
                      </div>
                    </form>
                  </div>
                  {isEditing && planError && (
                    <p className={cn("mt-2 pl-2 text-[0.74rem] font-medium", plan.dark ? "text-red-300" : "text-red-600")}>
                      {planError}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-[#e4e4e7] bg-[#fafafa] p-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="text-[0.95rem] font-semibold text-[#09090b]">
              Pre-register free with your email. No credit card needed.
            </p>
            <p className="text-[0.83rem] text-[#52525b]">
              Early registrants unlock beta onboarding waves across all 5 core AI engines plus founding pricing protection.
            </p>
          </div>
          <button
            type="button"
            onClick={jumpToHeroSignup}
            className="group rl-btn-dark shrink-0 py-2.5 px-5 text-[0.86rem]"
          >
            <RollText>Join Waitlist</RollText>
          </button>
        </div>
      </div>
    </section>
  );
}
