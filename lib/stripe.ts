import Stripe from "stripe";

// Lazy singleton — avoids module-level instantiation at build time
// when STRIPE_SECRET_KEY is not present in the environment.
let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY is not configured");
    _stripe = new Stripe(key, { apiVersion: "2026-05-27.dahlia" });
  }
  return _stripe;
}

export const STRIPE_PRICES: Record<string, string> = {
  initiate: process.env.STRIPE_PRICE_INITIATE ?? "",
  adept: process.env.STRIPE_PRICE_ADEPT ?? "",
  master: process.env.STRIPE_PRICE_MASTER ?? "",
  founding_tiger: process.env.STRIPE_PRICE_FOUNDING_TIGER ?? "",
};
