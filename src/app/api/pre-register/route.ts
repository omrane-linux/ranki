import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import {
  BILLING_CYCLES,
  VALID_PLANS,
  WAITLIST_SOURCES,
  isValidEmail,
  normalizeEmail,
  type BillingCycle,
  type PlanName,
  type WaitlistSource,
} from "@/lib/waitlist";

interface RequestBody {
  email?: unknown;
  source?: unknown;
  plan?: unknown;
  billingCycle?: unknown;
}

export async function POST(req: NextRequest) {
  let body: RequestBody;
  try {
    body = (await req.json()) as RequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const rawSource = body.source ?? "hero";
  if (
    typeof rawSource !== "string" ||
    !WAITLIST_SOURCES.includes(rawSource as WaitlistSource)
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid registration source." },
      { status: 400 }
    );
  }
  const source = rawSource as WaitlistSource;

  let plan: PlanName | null = null;
  if (body.plan !== undefined && body.plan !== null) {
    if (
      typeof body.plan !== "string" ||
      !VALID_PLANS.includes(body.plan as PlanName)
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid plan selection." },
        { status: 400 }
      );
    }
    plan = body.plan as PlanName;
  }

  let billingCycle: BillingCycle | null = null;
  if (body.billingCycle !== undefined && body.billingCycle !== null) {
    if (
      typeof body.billingCycle !== "string" ||
      !BILLING_CYCLES.includes(body.billingCycle as BillingCycle)
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid billing cycle." },
        { status: 400 }
      );
    }
    billingCycle = body.billingCycle as BillingCycle;
  }

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("pre_registrations").insert({
      email,
      plan,
      billing_cycle: billingCycle,
      source,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          {
            ok: true,
            alreadyRegistered: true,
            email,
            plan,
          },
          { status: 200 }
        );
      }

      console.error("Supabase pre_registrations insert failed:", error);
      if (error.code === "42P01" || error.code === "PGRST205") {
        return NextResponse.json(
          {
            ok: false,
            error: "Waitlist database table is not initialized yet.",
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          error: "Could not save your pre-registration right now.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        alreadyRegistered: false,
        email,
        plan,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Pre-registration handler error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Server configuration error while saving pre-registration.",
      },
      { status: 500 }
    );
  }
}
