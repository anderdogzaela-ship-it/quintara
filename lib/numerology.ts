const MASTER_NUMBERS = new Set([11, 22, 33]);

function reduceDigits(n: number): number {
  while (n > 9 && !MASTER_NUMBERS.has(n)) {
    n = String(n)
      .split("")
      .reduce((sum, d) => sum + parseInt(d), 0);
  }
  return n;
}

export function calcLifePath(birthDate: string): number {
  // birthDate format: YYYY-MM-DD
  const digits = birthDate.replace(/-/g, "").split("").map(Number);
  const sum = digits.reduce((a, b) => a + b, 0);
  return reduceDigits(sum);
}

export const LIFE_PATH_MEANINGS: Record<number, { title: string; summary: string; domains: string[] }> = {
  1: {
    title: "The Pioneer",
    summary: "You are here to lead, create, and forge new paths. Independence and innovation are your gifts.",
    domains: ["Sacred Geometry", "Alchemy & Transformation", "Human Design"],
  },
  2: {
    title: "The Diplomat",
    summary: "You carry the gift of harmony and intuition. Your path is one of balance, partnership, and deep listening.",
    domains: ["Kabbalah", "I Ching", "Angels & Spirit Guides"],
  },
  3: {
    title: "The Creator",
    summary: "Expression, joy, and creativity define your journey. You are the voice the world needs to hear.",
    domains: ["Tarot", "Runes & Norse Wisdom", "Dream Interpretation"],
  },
  4: {
    title: "The Architect",
    summary: "You build systems that last. Discipline, integrity, and structure are the foundations of your mastery.",
    domains: ["Sacred Geometry", "Akashic Records", "Numerology"],
  },
  5: {
    title: "The Liberator",
    summary: "Freedom, adventure, and transformation are your calling. You are a catalyst for change in every room.",
    domains: ["Shamanism", "Alchemy & Transformation", "Western Astrology"],
  },
  6: {
    title: "The Nurturer",
    summary: "Love, responsibility, and beauty define your soul's work. You heal and harmonize wherever you go.",
    domains: ["Crystal Healing", "Chakras & Energy", "Angels & Spirit Guides"],
  },
  7: {
    title: "The Seeker",
    summary: "Truth, wisdom, and spiritual depth are your path. You are drawn to the mysteries hidden beneath the surface.",
    domains: ["Kabbalah", "Ancient Mysteries", "Akashic Records"],
  },
  8: {
    title: "The Powerhouse",
    summary: "Abundance, authority, and material mastery are your domain. You are here to build something that endures.",
    domains: ["Human Design", "Gene Keys", "Chinese Astrology"],
  },
  9: {
    title: "The Sage",
    summary: "Compassion, completion, and universal wisdom are your gifts. You are the elder the world returns to.",
    domains: ["Shadow Work & Integration", "Ancient Mysteries", "Gene Keys"],
  },
  11: {
    title: "The Illuminator",
    summary: "You are a master number — a spiritual messenger. Your sensitivity is your superpower.",
    domains: ["Akashic Records", "Angels & Spirit Guides", "Tarot"],
  },
  22: {
    title: "The Master Builder",
    summary: "The rarest path. You are here to build something that serves humanity for generations.",
    domains: ["Sacred Geometry", "I Ching", "Human Design"],
  },
  33: {
    title: "The Master Teacher",
    summary: "Pure compassionate wisdom. You carry the vibration of unconditional love and service.",
    domains: ["Chakras & Energy", "Shadow Work & Integration", "Ancient Mysteries"],
  },
};
