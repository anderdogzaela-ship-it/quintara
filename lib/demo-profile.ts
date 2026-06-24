// Sample profile used in DEMO_MODE (no Supabase required)
// Born 1988-11-22 → Life Path 5 (The Liberator), Scorpio, Year of the Dragon

export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const DEMO_USER = {
  id: "demo-user-id",
  email: "demo@quintara.app",
};

export const DEMO_PROFILE = {
  id: "demo-user-id",
  display_name: "Seeker",
  birth_date: "1988-11-22",
  life_path: 5,
  sun_sign: "Scorpio",
  chinese_animal: "Dragon",
  tier_level: 1,        // Initiate — shows some locked, some open
  tier_key: "initiate",
  onboarding_complete: true,
  stripe_customer_id: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};
