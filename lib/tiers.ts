export type TierKey = "seeker" | "initiate" | "adept" | "master" | "founding_tiger";

export interface Tier {
  key: TierKey;
  level: number;
  name: string;
  price: string;
  priceNum: number;
  billing: string;
  stripePriceEnv: string | null;
  description: string;
  lessonCount: number;
  features: string[];
  oracleQueries: number | null;
  color: string;
  borderColor: string;
  badge: string;
}

export const TIERS: Tier[] = [
  {
    key: "seeker",
    level: 0,
    name: "Seeker",
    price: "Free",
    priceNum: 0,
    billing: "forever",
    stripePriceEnv: null,
    description: "Begin your path. Explore the foundations of self-knowledge.",
    lessonCount: 5,
    features: [
      "5 foundation lessons",
      "Cosmic profile (Life Path, Sun Sign, Chinese Animal)",
      "Introduction to all 20 domains",
      "Community access",
    ],
    oracleQueries: 0,
    color: "#7a7a9a",
    borderColor: "#2a2d4a",
    badge: "✦",
  },
  {
    key: "initiate",
    level: 1,
    name: "Initiate",
    price: "€29",
    priceNum: 29,
    billing: "per month",
    stripePriceEnv: "STRIPE_PRICE_INITIATE",
    description: "Step through the veil. Access your personalized lesson path.",
    lessonCount: 25,
    features: [
      "25 personalized lessons",
      "5 knowledge domains",
      "Oracle access (10 queries/day)",
      "Progress tracking",
      "Monthly group ritual session",
    ],
    oracleQueries: 10,
    color: "#60a5fa",
    borderColor: "#3b82f6",
    badge: "◈",
  },
  {
    key: "adept",
    level: 2,
    name: "Adept",
    price: "€59",
    priceNum: 59,
    billing: "per month",
    stripePriceEnv: "STRIPE_PRICE_ADEPT",
    description: "Deepen the work. Traverse half the sacred domains.",
    lessonCount: 60,
    features: [
      "60 personalized lessons",
      "10 knowledge domains",
      "Oracle access (unlimited)",
      "Domain mastery certificates",
      "Live Q&A sessions",
      "Early access to new content",
    ],
    oracleQueries: null,
    color: "#a07dd4",
    borderColor: "#7c5cbf",
    badge: "⬡",
  },
  {
    key: "master",
    level: 3,
    name: "Master",
    price: "€149",
    priceNum: 149,
    billing: "per month",
    stripePriceEnv: "STRIPE_PRICE_MASTER",
    description: "The complete path. All 100 lessons across all 20 domains.",
    lessonCount: 100,
    features: [
      "All 100 lessons",
      "All 20 knowledge domains",
      "Unlimited oracle access",
      "1:1 monthly reading session",
      "Master's inner circle community",
      "Priority support",
    ],
    oracleQueries: null,
    color: "#c9a84c",
    borderColor: "#c9a84c",
    badge: "★",
  },
  {
    key: "founding_tiger",
    level: 4,
    name: "Founding Tiger",
    price: "€888",
    priceNum: 888,
    billing: "one time, forever",
    stripePriceEnv: "STRIPE_PRICE_FOUNDING_TIGER",
    description: "Triple abundance. Lifetime access. You are part of the origin.",
    lessonCount: 100,
    features: [
      "Everything in Master — forever",
      "Founding Tiger badge and status",
      "Founding council membership",
      "All future content, free",
      "Name in the Hall of Tigers",
      "888 founding members only",
    ],
    oracleQueries: null,
    color: "#e8c97e",
    borderColor: "#e8c97e",
    badge: "🐯",
  },
];

export function getTierByKey(key: TierKey): Tier {
  return TIERS.find((t) => t.key === key) ?? TIERS[0];
}

export function getTierByLevel(level: number): Tier {
  return TIERS.find((t) => t.level === level) ?? TIERS[0];
}

export function canAccess(userLevel: number, requiredLevel: number): boolean {
  return userLevel >= requiredLevel;
}
