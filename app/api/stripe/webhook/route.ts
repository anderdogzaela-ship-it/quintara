import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createClient as createSupabaseAdminClient } from "@supabase/supabase-js";
import type Stripe from "stripe";

// Use service role key for webhook handler — bypasses RLS
function getAdminClient() {
  return createSupabaseAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

async function updateUserTier(userId: string, tierLevel: number, tierKey: string) {
  const supabase = getAdminClient();
  await supabase
    .from("profiles")
    .update({ tier_level: tierLevel, tier_key: tierKey })
    .eq("id", userId);
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const { userId, tierKey, tierLevel } = session.metadata ?? {};
      if (userId && tierKey && tierLevel) {
        await updateUserTier(userId, parseInt(tierLevel), tierKey);
      }
      break;
    }

    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      const userId = sub.metadata?.userId;
      if (userId) {
        // Downgrade to Seeker on subscription cancellation
        await updateUserTier(userId, 0, "seeker");
      }
      break;
    }

    case "invoice.payment_failed": {
      // Log only — do not immediately downgrade; Stripe will retry
      console.warn("Payment failed for subscription:", event.data.object);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
