import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

export const STRIPE_PRICES: Record<string, string> = {
  initiate: process.env.STRIPE_PRICE_INITIATE ?? "",
  adept: process.env.STRIPE_PRICE_ADEPT ?? "",
  master: process.env.STRIPE_PRICE_MASTER ?? "",
  founding_tiger: process.env.STRIPE_PRICE_FOUNDING_TIGER ?? "",
};
