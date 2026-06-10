import type { Service, Gem, Rudraksha, City, ZodiacSign } from "./types";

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
      "Lagna & Moon-sign analysis",
      "All 9 graha placements & strengths",
      "Active & upcoming Vimshottari dashas",
      "Key yogas and what they mean for you",
      "Practical prioritised remedies",
      "Recording of the session",
    ],
  },
  {
    slug: "kundli-milan",
    name: "Kundli Milan (Match)",
    price: 2100,
    duration: "60 min",
    tag: "For families",
    iconKey: "hearts",
    short: "Ashtakoot Guna Milan across 36 points, plus Mangal dosha and remedies for a marriage that holds.",
    includes: [
      "Full Ashtakoot 36-guna scoring",
      "Mangal/Manglik dosha check for both",
      "Nadi & Bhakoot dosha analysis",
      "Longevity & progeny indications",
      "Remedies where scores fall short",
      "Written compatibility report",
    ],
  },
  {
    slug: "career-finance",
    name: "Career & Finance",
    price: 1800,
    duration: "45 min",
    tag: null,
    iconKey: "briefcase",
    short: "The 10th house, dasha timing and transits read together to time your next big move.",
    includes: [
      "10th & 11th house analysis",
      "Best windows for a career move",
      "Business vs. service indications",
      "Saturn & Jupiter transit timing",
      "Wealth yogas in your chart",
      "Remedies to strengthen career grahas",
    ],
  },
  {
    slug: "gemstone",
    name: "Gemstone Recommendation",
    price: 1200,
    duration: "30 min",
    tag: null,
    iconKey: "gem",
    short: "Which navratna strengthens your weak grahas, the right weight, metal, finger and muhurat to wear it.",
    includes: [
      "Analysis of weak & benefic grahas",
      "Primary & alternate gemstone",
      "Exact carat weight & metal",
      "Finger & day to wear",
      "Energising muhurat & mantra",
      "Link to certified stones in our store",
    ],
  },
  {
    slug: "vastu",
    name: "Vastu Consultation",
    price: 3500,
    duration: "On-site",
    tag: "On-site",
    iconKey: "home",
    short: "Align home or workplace with the five elements and directional energies for flow and prosperity.",
    includes: [
      "Floor-plan & direction assessment",
      "Room-by-room corrections",
      "Entrance kitchen & bedroom focus",
      "Element-balancing remedies",
      "Non-structural fixes prioritised",
      "Follow-up after changes",
    ],
  },
  {
    slug: "muhurat",
    name: "Muhurat & Remedies",
    price: 900,
    duration: "30 min",
    tag: null,
    iconKey: "calendar",
    short: "Auspicious timing for weddings, business and travel, with mantra and ritual remedies for doshas.",
    includes: [
      "Muhurat for your specific event",
      "Panchang & chart cross-check",
      "Choghadiya & hora guidance",
      "Mantra & ritual remedies",
      "Items & sankalp checklist",
      "Backup dates if the first slips",
    ],
  },
];

export const GEMS: Gem[] = [
  { planet: "Sun · Surya",    name: "Ruby (Manik)",              desc: "Confidence, authority, vitality.",               price: 18500, color: "#c0263a", sign: "Leo",         benefit: "Authority",  rating: 5 },
  { planet: "Moon · Chandra", name: "Pearl (Moti)",              desc: "Calm, emotional balance, intuition.",            price:  6200, color: "#d8d2c4", sign: "Cancer",      benefit: "Calm",       rating: 4 },
  { planet: "Mars · Mangal",  name: "Red Coral (Moonga)",        desc: "Courage, drive, protection.",                   price:  4800, color: "#d1402a", sign: "Aries",       benefit: "Courage",    rating: 5 },
  { planet: "Mercury · Budh", name: "Emerald (Panna)",           desc: "Intellect, speech, commerce.",                  price: 22000, color: "#1f8a5a", sign: "Gemini",      benefit: "Intellect",  rating: 5 },
  { planet: "Jupiter · Guru", name: "Yellow Sapphire (Pukhraj)", desc: "Wisdom, fortune, marriage.",                    price: 26500, color: "#e0b53a", sign: "Sagittarius", benefit: "Fortune",    rating: 5 },
  { planet: "Venus · Shukra", name: "Diamond (Heera)",           desc: "Love, luxury, artistry.",                       price: 48000, color: "#cdbfae", sign: "Libra",       benefit: "Love",       rating: 4 },
  { planet: "Saturn · Shani", name: "Blue Sapphire (Neelam)",   desc: "Discipline, swift karma.",                      price: 31000, color: "#2a3f8a", sign: "Capricorn",   benefit: "Discipline", rating: 5 },
  { planet: "Rahu",           name: "Hessonite (Gomed)",         desc: "Clarity through confusion.",                    price:  5400, color: "#a8642a", sign: "—",           benefit: "Clarity",    rating: 4 },
  { planet: "Ketu",           name: "Cat's Eye (Lehsunia)",      desc: "Protection, detachment, focus.",                price:  5900, color: "#8a7a3a", sign: "—",           benefit: "Protection", rating: 4 },
  { planet: "Sun · Surya",    name: "Star Ruby",                 desc: "Vitality with a celestial asterism.",           price: 27000, color: "#a81e30", sign: "Leo",         benefit: "Authority",  rating: 5 },
  { planet: "Moon · Chandra", name: "South Sea Pearl",           desc: "Premium lustre for emotional poise.",           price: 14500, color: "#e8e2d4", sign: "Cancer",      benefit: "Calm",       rating: 5 },
  { planet: "Jupiter · Guru", name: "Ceylon Pukhraj",            desc: "Top-grade Sri Lankan yellow sapphire.",         price: 39000, color: "#e6bd45", sign: "Sagittarius", benefit: "Fortune",    rating: 5 },
];

export const RUDS: Rudraksha[] = [
  { planet: "1 Mukhi · Sun",      name: "Ek Mukhi",         desc: "Shiva himself. Focus and liberation.",           price: 15000, color: "#8a5a2a", mukhi: "1 Mukhi",  benefit: "Focus",       rating: 5 },
  { planet: "2 Mukhi · Moon",     name: "Do Mukhi",         desc: "Ardhanarishvara. Harmony in relationships.",    price:  1800, color: "#9a6a3a", mukhi: "2 Mukhi",  benefit: "Harmony",     rating: 4 },
  { planet: "3 Mukhi · Mars",     name: "Teen Mukhi",       desc: "Agni. Releases past guilt, raises energy.",    price:  1400, color: "#7a4a22", mukhi: "3 Mukhi",  benefit: "Energy",      rating: 4 },
  { planet: "5 Mukhi · Jupiter",  name: "Panch Mukhi",      desc: "Kalagni Rudra. Health and peace.",              price:   600, color: "#8a5a2a", mukhi: "5 Mukhi",  benefit: "Peace",       rating: 5 },
  { planet: "6 Mukhi · Venus",    name: "Chhah Mukhi",      desc: "Kartikeya. Willpower and charm.",               price:  1600, color: "#9a6a3a", mukhi: "6 Mukhi",  benefit: "Charm",       rating: 4 },
  { planet: "7 Mukhi · Saturn",   name: "Saat Mukhi",       desc: "Mahalakshmi. Wealth, relief from Shani.",      price:  2200, color: "#7a4a22", mukhi: "7 Mukhi",  benefit: "Wealth",      rating: 5 },
  { planet: "8 Mukhi · Rahu",     name: "Aath Mukhi",       desc: "Ganesha. Removes obstacles.",                  price:  2600, color: "#8a5a2a", mukhi: "8 Mukhi",  benefit: "Obstacles",   rating: 4 },
  { planet: "Gauri Shankar",      name: "Joined Bead",      desc: "Shiva-Parvati union. Marital bliss.",           price:  3200, color: "#9a6a3a", mukhi: "Joined",   benefit: "Harmony",     rating: 5 },
  { planet: "9 Mukhi · Ketu",     name: "Nau Mukhi",        desc: "Durga. Courage and fearlessness.",              price:  2900, color: "#7a4a22", mukhi: "9 Mukhi",  benefit: "Courage",     rating: 4 },
  { planet: "11 Mukhi · Hanuman", name: "Gyarah Mukhi",     desc: "Hanuman. Wisdom and protection.",               price:  4200, color: "#8a5a2a", mukhi: "11 Mukhi", benefit: "Protection",  rating: 5 },
  { planet: "14 Mukhi · Shani",   name: "Chaudah Mukhi",    desc: "Devamani. Sixth sense, divine grace.",          price:  9800, color: "#6a4020", mukhi: "14 Mukhi", benefit: "Intuition",   rating: 5 },
  { planet: "Mala · 108+1",       name: "Panch Mukhi Mala", desc: "108-bead japa mala for daily sadhana.",         price:  2400, color: "#8a5a2a", mukhi: "5 Mukhi",  benefit: "Peace",       rating: 5 },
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
