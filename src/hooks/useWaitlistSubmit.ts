"use client";

import { useState } from "react";
import {
  isValidEmail,
  normalizeEmail,
  submitPreRegistration,
  type BillingCycle,
  type PreRegisterResponse,
  type WaitlistSource,
} from "@/lib/waitlist";

interface SubmitOptions {
  email: string;
  source: WaitlistSource;
  plan?: string | null;
  billingCycle?: BillingCycle | null;
  invalidMessage?: string;
}

/** Shared submission state hook for RankLoop waitlist forms. */
export function useWaitlistSubmit() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async ({
    email,
    source,
    plan = null,
    billingCycle = null,
    invalidMessage = "Please enter a valid email address.",
  }: SubmitOptions): Promise<PreRegisterResponse | null> => {
    if (submitting) return null;

    const cleaned = normalizeEmail(email);
    if (!isValidEmail(cleaned)) {
      setError(invalidMessage);
      return null;
    }

    setError(null);
    setSubmitting(true);
    try {
      const result = await submitPreRegistration({
        email: cleaned,
        source,
        plan,
        billingCycle,
      });

      if (!result.ok) {
        setError(result.error ?? "Unable to save your email right now.");
        return null;
      }

      return result;
    } finally {
      setSubmitting(false);
    }
  };

  return { submitting, error, setError, submit };
}
