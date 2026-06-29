import type { Service, Gem, Rudraksha, City, ZodiacSign, Itra } from "./types";

export const SERVICES: Service[] = [
  {
    slug: "janam-kundli",
    name: "Janam Kundli Reading",
    price: 1500,
    duration: "45 min",
    tag: "Most booked",
    iconKey: "chart",
    short: "A full birth-chart analysis: lagna, planetary placements, yogas and the dashas shaping your timeline.",
    includes: [
      "Lagan Kundli & Moon Sign Analysis",
      "All 9 Graha Placement & Strength",
      "Active & Upcoming Vimshottari Dasha",
      "Key Yogas and what they mean for you",
      "Critical Prioritised Remedies",
      "Recording of the Session",
    ],
  },
  {
    slug: "kundli-milan",
    name: "Kundli Milan (Match Making)",
    price: 2100,
    duration: "60 min",
    tag: "For families",
    iconKey: "hearts",
    short: "Ashtakoot Guna Milan across 36 points, plus Mangal dosha and remedies for a marriage that holds.",
    includes: [
      "Full Ashtakoot 36-Guna Scoring",
      "Mangal/Manglik Dosha Check for Both",
      "Nadi & Bhakoot Dosha Analysis",
      "Longevity & Progeny Indication",
      "Remedies where Scores Fall Short",
      "Written Compatibility Report",
    ],
  },
  {
    slug: "career-finance",
    name: "Career & Finance Consultation",
    price: 1500,
    duration: "30 min",
    tag: null,
    iconKey: "briefcase",
    short: "The 10th house, dasha timing and transits read together to time your next big move.",
    includes: [
      "10th & 11th House Analysis",
      "Best Windows for a Career Move",
      "Business vs Service Indication",
      "Saturn & Jupiter Transit Timing",
      "Wealth Yogas in Your Chart",
      "Remedies to Strengthen Career Grahas",
    ],
  },
  {
    slug: "gemstone",
    name: "Gemstone Recommendation",
    price: 1100,
    duration: "30 min",
    tag: null,
    iconKey: "gem",
    short: "Which navratna strengthens your weak grahas, the right weight, metal and muhurat to wear it.",
    includes: [
      "Analysis of Weak & Benefic Grahas",
      "Primary & Alternate Gemstone Recommendation",
      "Exact Carat Weight & Metal Suggestion",
      "Energising Muhurat & Mantra",
      "Link to Certified Stones",
    ],
  },
  {
    slug: "vastu",
    name: "Vastu Consultation",
    price: 4500,
    duration: "On-site (1 hr)",
    tag: "On-site",
    iconKey: "home",
    short: "Align home or workplace with the five elements and directional energies for flow and prosperity.",
    includes: [
      "Floor Plan & Direction Assessment",
      "Room-by-Room Correction",
      "Entrance, Kitchen & Bedroom Focus",
      "Element Balancing Remedies",
      "Non-Structural Fixes Prioritised",
      "Follow-up after Changes",
    ],
  },
  {
    slug: "muhurat",
    name: "Muhurat & Remedies",
    price: 1100,
    duration: "30 min",
    tag: null,
    iconKey: "calendar",
    short: "Auspicious timing for weddings, business and travel, with mantra and ritual remedies for doshas.",
    includes: [
      "Muhurat for Your Specific Event",
      "Panchang & Chart Cross-check",
      "Choghadiya & Hora Guidance",
      "Mantra & Ritual Remedies",
      "Items & Sankalp Checklist",
      "Backup Dates if the First Option Slips",
    ],
  },
];

export const GEMS: Gem[] = [
  { planet: "Sun · Surya",    name: "Ruby (Manik)",              desc: "Confidence, authority, vitality.",               price: 24800, color: "#c0263a", sign: "Leo",         benefit: "Authority",  rating: 5 },
  { planet: "Moon · Chandra", name: "Pearl (Moti)",              desc: "Calm, emotional balance, intuition.",            price:  2500, color: "#d8d2c4", sign: "Cancer",      benefit: "Calm",       rating: 4 },
  { planet: "Mars · Mangal",  name: "Red Coral (Moonga)",        desc: "Courage, drive, protection.",                   price: 14800, color: "#d1402a", sign: "Aries",       benefit: "Courage",    rating: 5 },
  { planet: "Mercury · Budh", name: "Emerald (Panna)",           desc: "Intellect, speech, commerce.",                  price: 18000, color: "#1f8a5a", sign: "Gemini",      benefit: "Intellect",  rating: 5 },
  { planet: "Mercury · Budh", name: "Emerald Premium (Panna)",   desc: "Premium-grade emerald for deeper clarity.",     price: 26500, color: "#1a7a4a", sign: "Gemini",      benefit: "Intellect",  rating: 5 },
  { planet: "Jupiter · Guru", name: "Yellow Sapphire (Pukhraj)", desc: "Wisdom, fortune, marriage.",                    price: 33500, color: "#e0b53a", sign: "Sagittarius", benefit: "Fortune",    rating: 5 },
  { planet: "Venus · Shukra", name: "Diamond (Heera)",           desc: "Love, luxury, artistry.",                       price: 54700, color: "#cdbfae", sign: "Libra",       benefit: "Love",       rating: 4 },
  { planet: "Saturn · Shani", name: "Blue Sapphire (Neelam)",    desc: "Discipline, swift karma.",                      price: 42000, color: "#2a3f8a", sign: "Capricorn",   benefit: "Discipline", rating: 5 },
  { planet: "Rahu",           name: "Rahu Mani",                 desc: "Shields from Rahu's malefic influence.",        price:  6500, color: "#8a4a2a", sign: "—",           benefit: "Protection", rating: 4 },
  { planet: "Protective",     name: "Macch Mani",                desc: "Rare protective stone for prosperity.",         price:  1100, color: "#5a7a6a", sign: "—",           benefit: "Prosperity", rating: 4 },
  { planet: "Rahu",           name: "Hessonite (Gomed)",         desc: "Clarity through confusion.",                    price:  1800, color: "#a8642a", sign: "—",           benefit: "Clarity",    rating: 4 },
  { planet: "Ketu",           name: "Cat's Eye (Lehsunia)",      desc: "Protection, detachment, focus.",                price:  1500, color: "#8a7a3a", sign: "—",           benefit: "Focus",      rating: 4 },
];

export const RUDS: Rudraksha[] = [
  { planet: "1 Mukhi · Sun",      name: "Ek Mukhi",                desc: "Shiva himself. Focus and liberation.",            price:  8500, color: "#8a5a2a", mukhi: "1 Mukhi",  benefit: "Focus",        rating: 5 },
  { planet: "2 Mukhi · Moon",     name: "Do Mukhi",                desc: "Ardhanarishvara. Harmony in relationships.",     price:  5999, color: "#9a6a3a", mukhi: "2 Mukhi",  benefit: "Harmony",      rating: 4 },
  { planet: "3 Mukhi · Mars",     name: "Teen Mukhi",              desc: "Agni. Releases past guilt, raises energy.",     price:  1650, color: "#7a4a22", mukhi: "3 Mukhi",  benefit: "Energy",       rating: 4 },
  { planet: "4 Mukhi · Mercury",  name: "Chaar Mukhi",             desc: "Brahma. Intelligence and creativity.",          price:  1399, color: "#8a6a3a", mukhi: "4 Mukhi",  benefit: "Intelligence", rating: 4 },
  { planet: "5 Mukhi · Jupiter",  name: "Panch Mukhi",             desc: "Kalagni Rudra. Health and peace.",               price:  1249, color: "#8a5a2a", mukhi: "5 Mukhi",  benefit: "Peace",        rating: 5 },
  { planet: "6 Mukhi · Venus",    name: "Chhah Mukhi",             desc: "Kartikeya. Willpower and charm.",                price:  1549, color: "#9a6a3a", mukhi: "6 Mukhi",  benefit: "Charm",        rating: 4 },
  { planet: "7 Mukhi · Saturn",   name: "Saat Mukhi",              desc: "Mahalakshmi. Wealth, relief from Shani.",       price:  1499, color: "#7a4a22", mukhi: "7 Mukhi",  benefit: "Wealth",       rating: 5 },
  { planet: "8 Mukhi · Rahu",     name: "Aath Mukhi",              desc: "Ganesha. Removes obstacles.",                   price:  7778, color: "#8a5a2a", mukhi: "8 Mukhi",  benefit: "Obstacles",    rating: 4 },
  { planet: "9 Mukhi · Ketu",     name: "Nau Mukhi",               desc: "Durga. Courage and fearlessness.",               price: 12999, color: "#7a4a22", mukhi: "9 Mukhi",  benefit: "Courage",      rating: 4 },
  { planet: "10 Mukhi · Vishnu",  name: "Das Mukhi",               desc: "Vishnu. Protection and divine peace.",          price: 10999, color: "#8a5a2a", mukhi: "10 Mukhi", benefit: "Protection",   rating: 5 },
  { planet: "11 Mukhi · Hanuman", name: "Gyarah Mukhi",            desc: "Hanuman. Wisdom and protection.",                price: 13799, color: "#8a5a2a", mukhi: "11 Mukhi", benefit: "Wisdom",       rating: 5 },
  { planet: "Gauri Shankar",      name: "Gauri Shankar Rudraksha", desc: "Shiva-Parvati union. Marital bliss.",            price: 24950, color: "#9a6a3a", mukhi: "Joined",   benefit: "Harmony",      rating: 5 },
  { planet: "13 Mukhi · Venus",   name: "Terah Mukhi",             desc: "Indra. Fulfils desires and attracts luck.",     price: 11000, color: "#7a5a3a", mukhi: "13 Mukhi", benefit: "Fortune",      rating: 4 },
  { planet: "14 Mukhi · Shani",   name: "Chaudah Mukhi",           desc: "Devamani. Sixth sense, divine grace.",           price:  6599, color: "#6a4020", mukhi: "14 Mukhi", benefit: "Intuition",    rating: 5 },
  { planet: "15 Mukhi · Shiva",   name: "Pandrah Mukhi",           desc: "Pashupati. Spiritual awakening.",               price:  3849, color: "#8a5a2a", mukhi: "15 Mukhi", benefit: "Spirituality", rating: 4 },
  { planet: "Mala · 14 Mukhi",    name: "14 Mukhi Rudraksha Mala", desc: "Complete mala for powerful protection and grace.", price: 16750, color: "#8a5a2a", mukhi: "14 Mukhi", benefit: "Protection",   rating: 5 },
  { planet: "16 Mukhi · Sun",     name: "Solah Mukhi",             desc: "Victory, courage and fearlessness.",            price: 14799, color: "#8a6a2a", mukhi: "16 Mukhi", benefit: "Courage",      rating: 4 },
  { planet: "Mala · Pearl",       name: "Moti Mala",               desc: "Pearl bead mala for Moon's calm energy.",       price:  3999, color: "#d8d2c4", mukhi: "Mala",     benefit: "Calm",         rating: 4 },
  { planet: "Mala · Rudraksha",   name: "Rudraksha Mala",          desc: "Five-mukhi japa mala for daily sadhana.",       price:   999, color: "#8a5a2a", mukhi: "5 Mukhi",  benefit: "Peace",        rating: 5 },
  { planet: "Mala · Sphatik",     name: "Sphatik Mala",            desc: "Crystal quartz mala for purity and clarity.",   price:  1999, color: "#d0d8e0", mukhi: "Mala",     benefit: "Clarity",      rating: 4 },
];

export const ITRAS: Itra[] = [
  { name: "Chandan Itra",         desc: "Sacred sandalwood fragrance for peace and devotion.",  price: 1500, benefit: "Peace"    },
  { name: "Shukra Itra",          desc: "Venus-aligned fragrance for love and attraction.",      price: 2449, benefit: "Love"     },
  { name: "Business Growth Itra", desc: "Prosperity-enhancing blend for abundance and success.", price: 2999, benefit: "Wealth"   },
  { name: "Headache Relief Itra", desc: "Therapeutic fragrance blend for calm and relief.",      price: 1600, benefit: "Healing"  },
];

export const CITIES: City[] = [
  { label: "Mumbai IN",    lat:  19.0760, lon:  72.8777, tz:  5.5 },
  { label: "Delhi IN",     lat:  28.6139, lon:  77.2090, tz:  5.5 },
  { label: "Bengaluru IN", lat:  12.9716, lon:  77.5946, tz:  5.5 },
  { label: "Kolkata IN",   lat:  22.5726, lon:  88.3639, tz:  5.5 },
  { label: "Chennai IN",   lat:  13.0827, lon:  80.2707, tz:  5.5 },
  { label: "Pune IN",      lat:  18.5204, lon:  73.8567, tz:  5.5 },
  { label: "Hyderabad IN", lat:  17.3850, lon:  78.4867, tz:  5.5 },
  { label: "Jaipur IN",    lat:  26.9124, lon:  75.7873, tz:  5.5 },
  { label: "Lucknow IN",   lat:  26.8467, lon:  80.9462, tz:  5.5 },
  { label: "Varanasi IN",  lat:  25.3176, lon:  82.9739, tz:  5.5 },
  { label: "Ahmedabad IN", lat:  23.0225, lon:  72.5714, tz:  5.5 },
  { label: "London UK",    lat:  51.5074, lon:  -0.1278, tz:  0   },
  { label: "New York US",  lat:  40.7128, lon: -74.0060, tz: -5   },
  { label: "Dubai AE",     lat:  25.2048, lon:  55.2708, tz:  4   },
];

export const ZODIAC: ZodiacSign[] = [
  { glyph: "♈", name: "Aries",       dates: "Mar 21 – Apr 19", vibe: "A door opens — walk through it." },
  { glyph: "♉", name: "Taurus",      dates: "Apr 20 – May 20", vibe: "Patience is rewarded today." },
  { glyph: "♊", name: "Gemini",      dates: "May 21 – Jun 20", vibe: "Speak less, observe more." },
  { glyph: "♋", name: "Cancer",      dates: "Jun 21 – Jul 22", vibe: "Tend to home and heart." },
  { glyph: "♌", name: "Leo",         dates: "Jul 23 – Aug 22", vibe: "Your warmth draws allies." },
  { glyph: "♍", name: "Virgo",       dates: "Aug 23 – Sep 22", vibe: "Detail work pays off now." },
  { glyph: "♎", name: "Libra",       dates: "Sep 23 – Oct 22", vibe: "Seek balance, avoid extremes." },
  { glyph: "♏", name: "Scorpio",     dates: "Oct 23 – Nov 21", vibe: "Trust a deep instinct." },
  { glyph: "♐", name: "Sagittarius", dates: "Nov 22 – Dec 21", vibe: "Adventure favours you." },
  { glyph: "♑", name: "Capricorn",   dates: "Dec 22 – Jan 19", vibe: "Steady effort builds." },
  { glyph: "♒", name: "Aquarius",    dates: "Jan 20 – Feb 18", vibe: "An idea finds its people." },
  { glyph: "♓", name: "Pisces",      dates: "Feb 19 – Mar 20", vibe: "Rest, dream, then act." },
];

export const TITHI = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
];

export const VARA = [
  "Ravivara", "Somavara", "Mangalavara", "Budhavara",
  "Guruvara", "Shukravara", "Shanivara",
];

export const YOGA = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana",
  "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda",
];

export const NAKSHATRA = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira",
  "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
  "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati",
  "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha",
  "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];
