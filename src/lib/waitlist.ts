export const WAITLIST_SOURCES = ["hero", "pricing", "cta"] as const;
export type WaitlistSource = (typeof WAITLIST_SOURCES)[number];

export const BILLING_CYCLES = ["monthly", "yearly"] as const;
export type BillingCycle = (typeof BILLING_CYCLES)[number];

export const VALID_PLANS = ["Starter", "Pro", "Agency", "Agency Plus"] as const;
export type PlanName = (typeof VALID_PLANS)[number];

export interface PreRegisterPayload {
  email: string;
  source: WaitlistSource;
  plan?: string | null;
  billingCycle?: BillingCycle | null;
}

export interface PreRegisterResponse {
  ok: boolean;
  alreadyRegistered?: boolean;
  email?: string;
  plan?: string | null;
  error?: string;
}

/** Normalize an email address for consistent deduplication. */
export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

/** Validate email format and RFC length bounds. */
export function isValidEmail(email: string): boolean {
  return (
    email.length >= 3 &&
    email.length <= 320 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

/** Submit a pre-registration payload to the server waitlist API route. */
export async function submitPreRegistration(
  payload: PreRegisterPayload
): Promise<PreRegisterResponse> {
  try {
    const res = await fetch("/api/pre-register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as PreRegisterResponse;

    if (!res.ok) {
      return {
        ok: false,
        error: data.error ?? "Unable to save your email right now.",
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      error: "Network error while submitting. Please try again.",
    };
  }
}
