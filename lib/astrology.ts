// Western Astrology — Sun sign from birth month/day
export interface SunSign {
  sign: string;
  symbol: string;
  element: string;
  quality: string;
  summary: string;
}

const SUN_SIGNS: SunSign[] = [
  { sign: "Aries", symbol: "♈", element: "Fire", quality: "Cardinal", summary: "Bold, courageous, and direct. You charge into the unknown with fearless energy." },
  { sign: "Taurus", symbol: "♉", element: "Earth", quality: "Fixed", summary: "Patient, sensual, and steadfast. You build beauty and security with unwavering determination." },
  { sign: "Gemini", symbol: "♊", element: "Air", quality: "Mutable", summary: "Curious, adaptable, and quick-witted. You connect ideas and people like no other." },
  { sign: "Cancer", symbol: "♋", element: "Water", quality: "Cardinal", summary: "Intuitive, nurturing, and deeply feeling. You are the emotional anchor of those around you." },
  { sign: "Leo", symbol: "♌", element: "Fire", quality: "Fixed", summary: "Radiant, creative, and generous. You are the heart of every gathering you enter." },
  { sign: "Virgo", symbol: "♍", element: "Earth", quality: "Mutable", summary: "Precise, devoted, and analytical. You see what others miss and heal what others overlook." },
  { sign: "Libra", symbol: "♎", element: "Air", quality: "Cardinal", summary: "Harmonious, just, and refined. You seek beauty and balance in all things." },
  { sign: "Scorpio", symbol: "♏", element: "Water", quality: "Fixed", summary: "Intense, perceptive, and transformative. You dive where others dare not and return changed." },
  { sign: "Sagittarius", symbol: "♐", element: "Fire", quality: "Mutable", summary: "Expansive, philosophical, and free. You are the eternal seeker of truth and horizon." },
  { sign: "Capricorn", symbol: "♑", element: "Earth", quality: "Cardinal", summary: "Disciplined, ambitious, and wise. You build legacies that outlast you." },
  { sign: "Aquarius", symbol: "♒", element: "Air", quality: "Fixed", summary: "Visionary, original, and humanitarian. You see the future before it arrives." },
  { sign: "Pisces", symbol: "♓", element: "Water", quality: "Mutable", summary: "Empathic, imaginative, and transcendent. You dissolve boundaries and access the infinite." },
];

export function getSunSign(month: number, day: number): SunSign {
  const dates = [
    [3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23],
    [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19],
  ];
  for (let i = 0; i < dates.length; i++) {
    const [m, d] = dates[i];
    if (month === m && day >= d) return SUN_SIGNS[i];
    if (month === (i === 11 ? 1 : dates[i + 1]?.[0]) && day < (dates[i + 1]?.[1] ?? 21)) return SUN_SIGNS[i];
  }
  return SUN_SIGNS[11]; // Pisces fallback
}

export function getSunSignFromDate(birthDate: string): SunSign {
  const [, mm, dd] = birthDate.split("-").map(Number);
  return getSunSign(mm, dd);
}

// Chinese Astrology — animal from birth year
export interface ChineseAnimal {
  animal: string;
  symbol: string;
  element: string;
  summary: string;
}

const CHINESE_ANIMALS: ChineseAnimal[] = [
  { animal: "Rat", symbol: "🐀", element: "Water", summary: "Resourceful, quick-witted, and charming. You find opportunity in every shadow." },
  { animal: "Ox", symbol: "🐂", element: "Earth", summary: "Reliable, diligent, and determined. You accomplish through persistent, quiet strength." },
  { animal: "Tiger", symbol: "🐯", element: "Wood", summary: "Brave, competitive, and unpredictable. You are a natural leader who commands respect." },
  { animal: "Rabbit", symbol: "🐇", element: "Wood", summary: "Gentle, elegant, and diplomatic. You navigate life with grace and artistic sensitivity." },
  { animal: "Dragon", symbol: "🐉", element: "Earth", summary: "Powerful, charismatic, and visionary. You are the most auspicious sign — a force of nature." },
  { animal: "Snake", symbol: "🐍", element: "Fire", summary: "Wise, intuitive, and mysterious. You process the world through depth and inner knowing." },
  { animal: "Horse", symbol: "🐴", element: "Fire", summary: "Energetic, free-spirited, and magnetic. You are driven by passion and the thrill of new horizons." },
  { animal: "Goat", symbol: "🐐", element: "Earth", summary: "Creative, empathetic, and gentle. You bring art and calm to a restless world." },
  { animal: "Monkey", symbol: "🐒", element: "Metal", summary: "Clever, inventive, and playful. Your mind is always ten steps ahead." },
  { animal: "Rooster", symbol: "🐓", element: "Metal", summary: "Observant, hardworking, and courageous. You are precise and demand excellence." },
  { animal: "Dog", symbol: "🐕", element: "Earth", summary: "Loyal, honest, and protective. You are the guardian others turn to in darkness." },
  { animal: "Pig", symbol: "🐖", element: "Water", summary: "Generous, sincere, and indulgent. You live fully and love unconditionally." },
];

export function getChineseAnimal(year: number): ChineseAnimal {
  // 1900 is the year of the Rat
  const index = ((year - 1900) % 12 + 12) % 12;
  return CHINESE_ANIMALS[index];
}

export function getChineseAnimalFromDate(birthDate: string): ChineseAnimal {
  const year = parseInt(birthDate.split("-")[0]);
  return getChineseAnimal(year);
}

export function getCosmicProfile(birthDate: string) {
  const [yyyy, mm, dd] = birthDate.split("-").map(Number);
  const { calcLifePath, LIFE_PATH_MEANINGS } = require("./numerology");
  const lifePath = calcLifePath(birthDate);
  const lifePathMeaning = LIFE_PATH_MEANINGS[lifePath];
  const sunSign = getSunSignFromDate(birthDate);
  const chineseAnimal = getChineseAnimal(yyyy);
  return { lifePath, lifePathMeaning, sunSign, chineseAnimal };
}
