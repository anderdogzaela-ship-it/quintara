export interface Domain {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  domain: string;
  tierRequired: number;
  duration: string;
  summary: string;
  content: string;
  tags: string[];
}

export const DOMAINS: Domain[] = [
  { id: "numerology", name: "Numerology", icon: "∞", description: "Decode the sacred mathematics woven into your birth." },
  { id: "western-astrology", name: "Western Astrology", icon: "♈", description: "The language of the planets and their influence on your soul." },
  { id: "chinese-astrology", name: "Chinese Astrology", icon: "☯", description: "Ancient animal wisdom from the celestial cycle of twelve." },
  { id: "tarot", name: "Tarot", icon: "🃏", description: "The 78 archetypes that map every human experience." },
  { id: "sacred-geometry", name: "Sacred Geometry", icon: "△", description: "The mathematical blueprints underlying all creation." },
  { id: "chakras", name: "Chakras & Energy", icon: "◉", description: "The seven energy centers governing your physical and spiritual life." },
  { id: "meditation", name: "Meditation & Mindfulness", icon: "☮", description: "Practices to still the mind and access inner knowing." },
  { id: "dream-interpretation", name: "Dream Interpretation", icon: "☽", description: "The symbolic language your unconscious speaks while you sleep." },
  { id: "kabbalah", name: "Kabbalah", icon: "✡", description: "The mystical tradition of the Tree of Life and divine emanations." },
  { id: "ancient-mysteries", name: "Ancient Mysteries", icon: "𓂀", description: "Wisdom traditions hidden within the world's oldest civilizations." },
  { id: "alchemy", name: "Alchemy & Transformation", icon: "⚗", description: "The inner and outer process of turning lead into gold." },
  { id: "shamanism", name: "Shamanism", icon: "🪶", description: "Earth-based practices for healing, vision, and soul retrieval." },
  { id: "crystals", name: "Crystal Healing", icon: "💎", description: "The vibrational medicine of stones formed over millennia." },
  { id: "akashic", name: "Akashic Records", icon: "📜", description: "The energetic library containing every soul's journey." },
  { id: "human-design", name: "Human Design", icon: "⬡", description: "Your energetic blueprint for decision-making and authentic living." },
  { id: "gene-keys", name: "Gene Keys", icon: "🧬", description: "A journey through your genetic code toward your highest potential." },
  { id: "i-ching", name: "I Ching", icon: "☰", description: "The Book of Changes — ancient oracle of the cosmos." },
  { id: "runes", name: "Runes & Norse Wisdom", icon: "ᚱ", description: "The sacred alphabet of the Norse tradition and its divinatory power." },
  { id: "angels", name: "Angels & Spirit Guides", icon: "✦", description: "Working with unseen allies who walk beside your path." },
  { id: "shadow-work", name: "Shadow Work & Integration", icon: "◑", description: "The alchemical work of reclaiming the parts of yourself you hid." },
];

export const LESSONS: Lesson[] = [
  // Free tier (0) — 5 lessons
  {
    id: "l001",
    slug: "what-is-numerology",
    title: "What Is Numerology?",
    domain: "numerology",
    tierRequired: 0,
    duration: "12 min",
    summary: "An introduction to the ancient science of numbers and why your birth date carries a vibrational signature.",
    content: `Numerology is one of the oldest esoteric sciences, predating even astrology in some traditions. At its core, it is the study of the symbolic meaning of numbers and their influence on human life.\n\nEvery number from 1 to 9 (and the master numbers 11, 22, and 33) carries a unique vibrational frequency. These frequencies interact with the dates and names that define our earthly existence.\n\nYour Life Path number — calculated from your birth date — is the single most important number in your numerological profile. It describes the nature of your soul's journey in this lifetime: your gifts, your challenges, and the deeper lessons you came to embody.\n\nIn this course, you will learn to calculate your own Life Path number, understand its meaning, and begin reading the numbers that appear throughout your life as messages from the universe.`,
    tags: ["foundation", "life path", "introduction"],
  },
  {
    id: "l002",
    slug: "your-sun-sign",
    title: "Your Sun Sign: The Core of You",
    domain: "western-astrology",
    tierRequired: 0,
    duration: "15 min",
    summary: "Understand what your Sun sign truly represents — not the caricature, but the soul.",
    content: `The Sun sign is where most people begin their astrological journey — and where most misunderstandings begin as well. Popular astrology has reduced the twelve signs to personality stereotypes. The deeper tradition holds something far richer.\n\nYour Sun sign describes the fundamental nature of your ego consciousness: how you express your will, what energizes you, and the archetype you are learning to embody in this life. It is not who you are — it is who you are becoming.\n\nThe Sun moves through a new sign every 30 days, and the sign it occupied at the moment of your birth colors every expression of your individuality. Fire signs (Aries, Leo, Sagittarius) express through action and inspiration. Earth signs (Taurus, Virgo, Capricorn) through form and material reality. Air signs (Gemini, Libra, Aquarius) through thought and relationship. Water signs (Cancer, Scorpio, Pisces) through emotion and the unconscious.\n\nIn the lessons that follow, you will explore your sign at the level of myth, psychology, and spiritual development.`,
    tags: ["foundation", "sun sign", "identity"],
  },
  {
    id: "l003",
    slug: "the-twelve-animals",
    title: "The Twelve Celestial Animals",
    domain: "chinese-astrology",
    tierRequired: 0,
    duration: "14 min",
    summary: "Meet the twelve animals of the Chinese zodiac and discover what your birth year reveals.",
    content: `Chinese astrology operates on a sixty-year cycle built from five rotations of a twelve-year animal cycle. Each year is governed by one of twelve animals — the Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, and Pig — and each carries a distinct energy that shapes those born in that year.\n\nUnlike Western astrology, which places the Sun at the center, Chinese astrology is a relational system. Your animal describes not just your personality but your relationship to time, to society, and to the cosmic rhythm of the universe.\n\nThe year you were born also carries one of five elemental qualities: Wood, Fire, Earth, Metal, or Water. The combination of your animal and element creates a unique sixty-part signature that repeats only once every sixty years — your exact signature is genuinely rare.\n\nIn this lesson, you will discover your animal, its elemental quality, and what the ancients believed it means to arrive in the world wearing this particular mask.`,
    tags: ["foundation", "chinese zodiac", "animals"],
  },
  {
    id: "l004",
    slug: "what-is-a-chakra",
    title: "The Seven Gates Within",
    domain: "chakras",
    tierRequired: 0,
    duration: "18 min",
    summary: "A grounded introduction to the chakra system and what it actually means for your daily life.",
    content: `The chakra system is one of the most misunderstood frameworks in modern spirituality. Reduced to colored circles on wellness products, it is in reality a sophisticated map of human consciousness developed over thousands of years within the yogic and tantric traditions of India.\n\nThe Sanskrit word chakra means wheel or vortex. The tradition holds that the human body contains several primary energy centers — most systems count seven — arranged along the central channel of the spine. Each chakra governs specific aspects of physical, emotional, and spiritual experience.\n\nThe seven primary chakras, from root to crown: Muladhara (Root) — survival and belonging; Svadhisthana (Sacral) — creativity and desire; Manipura (Solar Plexus) — will and identity; Anahata (Heart) — love and connection; Vishuddha (Throat) — expression and truth; Ajna (Third Eye) — intuition and perception; Sahasrara (Crown) — transcendence and unity.\n\nIn this course, you will learn each chakra not as an abstraction but as lived experience: what it feels like when each is open, what the symptoms of imbalance are, and what practices restore flow.`,
    tags: ["foundation", "energy", "chakras"],
  },
  {
    id: "l005",
    slug: "the-shadow-self",
    title: "What Hides in the Shadow",
    domain: "shadow-work",
    tierRequired: 0,
    duration: "20 min",
    summary: "Carl Jung, the esoteric tradition, and the radical practice of reclaiming the rejected self.",
    content: `The shadow is the part of yourself you were taught not to be.\n\nCarl Jung introduced the concept to Western psychology, but mystics have worked with it for centuries under different names: the dweller on the threshold, the desert of the heart, the dark night of the soul. Every tradition that takes inner transformation seriously eventually confronts the same truth — you cannot become whole while rejecting parts of yourself.\n\nThe shadow is not evil. It is everything you pushed out of your conscious identity because you were told it was unacceptable — your anger, your ambition, your grief, your sexuality, your need for solitude, your hunger for power. These qualities do not disappear when you deny them. They operate underground, driving behavior in ways you cannot understand until you look.\n\nShadow work is the disciplined, compassionate practice of making the unconscious conscious. It requires honesty, courage, and — crucially — a guide. The oracle and the lessons in this course will serve as that guide.\n\nThis is where the real transformation begins.`,
    tags: ["foundation", "psychology", "shadow", "integration"],
  },
  // Initiate tier (1) — sample lessons
  {
    id: "l006",
    slug: "life-path-in-depth",
    title: "Your Life Path: The Complete Reading",
    domain: "numerology",
    tierRequired: 1,
    duration: "35 min",
    summary: "A deep-dive into what your Life Path number means across relationships, career, and spiritual growth.",
    content: `Your Life Path number is calculated but its meaning is lived. In this extended lesson, we go beyond the keyword description and into the full texture of what it means to walk this particular path.\n\nWe will explore: how your Life Path expresses in childhood versus maturity; what its shadow expression looks like (the pattern you fall into when not consciously embodying the number); how it interacts with the numbers of those around you; and what the ancient traditions said about souls who carry this vibration.\n\nWe will also calculate your Expression Number (from your full name at birth) and your Soul Urge Number (from the vowels of your name), and show you how these three numbers form a complete numerological picture of who you are and what you are here to do.`,
    tags: ["numerology", "life path", "deep dive"],
  },
  {
    id: "l007",
    slug: "tarot-major-arcana",
    title: "The 22 Major Arcana",
    domain: "tarot",
    tierRequired: 1,
    duration: "40 min",
    summary: "The Fool's Journey through the 22 archetypal cards that map the entire human experience.",
    content: `The Major Arcana is the spine of the Tarot. Twenty-two cards, numbered 0 through 21, each representing a universal archetype — a force, experience, or stage of development that every human soul moves through.\n\nThe sequence is known as the Fool's Journey: the soul (The Fool, card 0) sets out into the world with nothing but innocence and potential. Through encounters with The Magician, The High Priestess, The Empress, The Emperor, and each card that follows, the Fool is shaped, tested, transformed, and eventually reaches The World (card 21) — completion and the threshold of the next journey.\n\nYour personal numerology reveals which major arcana cards are your Soul Card (Life Path) and your Year Card (current solar year), the two archetypes most actively present in your life right now.`,
    tags: ["tarot", "major arcana", "archetypes"],
  },
  // Adept tier (2) — sample lessons
  {
    id: "l008",
    slug: "akashic-records-access",
    title: "Accessing the Akashic Records",
    domain: "akashic",
    tierRequired: 2,
    duration: "45 min",
    summary: "The theory, ethics, and practice of opening the Akashic field for personal and collective healing.",
    content: `The Akashic Records are described across traditions as an energetic library containing every thought, word, deed, and intention of every soul across all time. The word Akasha comes from Sanskrit — it refers to the primary substance from which all material reality emerges.\n\nModern Akashic practitioners describe accessing this field as a meditative state in which information about one's soul path, past lives, and karmic contracts becomes accessible. The information received is not predictive — it is illuminating. It reveals why certain patterns repeat, what soul agreements are at play, and what the next steps of healing might be.\n\nIn this lesson, you will learn the opening prayer used in the Linda Howe tradition of Akashic study, practice a guided entry into the Records, and learn to ask questions that receive useful answers rather than confusion.`,
    tags: ["akashic", "records", "meditation", "healing"],
  },
  // Master tier (3) — sample lessons
  {
    id: "l009",
    slug: "sacred-geometry-temple",
    title: "Sacred Geometry: Building the Inner Temple",
    domain: "sacred-geometry",
    tierRequired: 3,
    duration: "55 min",
    summary: "How the mathematics of creation — the Fibonacci sequence, the Vesica Piscis, the Metatron's Cube — encode the architecture of consciousness.",
    content: `Sacred geometry is the study of the mathematical patterns that appear consistently across all scales of reality — from the spiral of a nautilus shell to the arrangement of seeds in a sunflower, from the proportions of ancient temples to the lattice of a crystal.\n\nThese patterns are not coincidental. They are the fingerprints of a creative intelligence that builds according to elegant, repeating principles. Learning to recognize and work with them is a form of attunement to the source code of existence.\n\nIn this advanced lesson, we explore: the Fibonacci sequence and the Golden Ratio (φ) and their presence in the human body; the Vesica Piscis as the geometry of creation; Metatron's Cube as a map containing all five Platonic solids; the Flower of Life as the template underlying all material forms; and practical meditative work with these forms to activate corresponding states of consciousness.`,
    tags: ["sacred geometry", "advanced", "mathematics", "consciousness"],
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonsByTier(maxTier: number): Lesson[] {
  return LESSONS.filter((l) => l.tierRequired <= maxTier);
}

export function getDomainById(id: string): Domain | undefined {
  return DOMAINS.find((d) => d.id === id);
}
