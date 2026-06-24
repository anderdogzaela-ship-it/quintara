import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { TIERS, type TierKey } from "@/lib/tiers";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { tierKey } = await req.json() as { tierKey: TierKey };
  const tier = TIERS.find((t) => t.key === tierKey);

  if (!tier || tier.key === "seeker" || !tier.stripePriceEnv) {
    return NextResponse.json({ error: "Invalid tier" }, { status: 400 });
  }

  const priceId = process.env[tier.stripePriceEnv];
  if (!priceId) {
    return NextResponse.json(
      { error: "Price not configured. Add the Stripe price ID to your .env." },
      { status: 500 }
    );
  }

  const isOneTime = tier.key === "founding_tiger";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const session = await getStripe().checkout.sessions.create({
    mode: isOneTime ? "payment" : "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/dashboard?upgraded=${tier.key}`,
    cancel_url: `${appUrl}/pricing`,
    customer_email: user.email,
    metadata: {
      userId: user.id,
      tierKey: tier.key,
      tierLevel: String(tier.level),
    },
    ...(isOneTime
      ? {}
      : {
          subscription_data: {
            metadata: { userId: user.id, tierKey: tier.key, tierLevel: String(tier.level) },
          },
        }),
  });

  return NextResponse.json({ url: session.url });
}
