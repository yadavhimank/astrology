import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumb } from "@/components/breadcrumb";
import { Accordion } from "@/components/accordion";
import { LearnArticleSchema, BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Learn Vedic Astrology — How to Read Your Kundli | Astro Prakash Vedic",
  description:
    "Understand your birth chart: the 12 bhavas, 9 grahas, 27 nakshatras, Vimshottari dasha, and yogas explained simply. A free guide to reading your Vedic kundli.",
  alternates: { canonical: "https://astroprakash.com/learn" },
  openGraph: {
    title: "Learn Vedic Astrology — How to Read Your Kundli | Astro Prakash Vedic",
    description:
      "Understand your birth chart: the 12 bhavas, 9 grahas, 27 nakshatras, Vimshottari dasha, and yogas explained simply. A free guide to reading your Vedic kundli.",
    type: "website",
    siteName: "Astro Prakash Vedic",
    locale: "en_IN",
    url: "https://astroprakash.com/learn",
    images: [{ url: "/og-default.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Vedic Astrology — How to Read Your Kundli | Astro Prakash Vedic",
    description:
      "Understand your birth chart: the 12 bhavas, 9 grahas, 27 nakshatras, Vimshottari dasha, and yogas explained simply. A free guide to reading your Vedic kundli.",
    images: ["/og-default.jpg"],
  },
};

// ─── Static data ─────────────────────────────────────────────────────────────

const LAYERS = [
  {
    label: "Lagna",
    desc: "Your ascendant — the sign rising at the moment of birth. The lens through which the entire chart is read.",
  },
  {
    label: "12 Bhavas",
    desc: "Twelve houses, each governing a domain of life from body and wealth to karma and liberation.",
  },
  {
    label: "9 Grahas",
    desc: "Nine planets — Sun through Saturn plus Rahu and Ketu — each carrying a distinct quality and agenda.",
  },
  {
    label: "27 Nakshatras",
    desc: "Lunar mansions that add fine-grain texture to every planet's placement, mood and timing.",
  },
  {
    label: "Vimshottari Dasha",
    desc: "A 120-year planetary period system that tracks which graha is active and what themes it brings forward.",
  },
];

const GRAMMAR_CARDS = [
  {
    num: "1",
    title: "Lagna",
    sub: "Ascendant",
    desc: "The sign on the eastern horizon at your exact birth moment. It shapes your body, your outlook, and the overarching direction of your life.",
  },
  {
    num: "2",
    title: "Bhavas",
    sub: "The Houses",
    desc: "Twelve divisions of the sky, each ruling a sphere of lived experience — health, wealth, relationships, career and beyond.",
  },
  {
    num: "3",
    title: "Grahas",
    sub: "The Planets",
    desc: "Nine classical planets including the lunar nodes. Each carries a quality, a signification, and an agenda that colours every house it occupies or aspects.",
  },
  {
    num: "4",
    title: "Nakshatras",
    sub: "Lunar Mansions",
    desc: "27 star-clusters through which the Moon travels its path. Each nakshatra adds granular texture to a planet's nature, timing and mood.",
  },
  {
    num: "5",
    title: "Vimshottari Dasha",
    sub: "",
    desc: "A 120-year cycle of planetary periods that determines which graha is active at any moment — and therefore which areas of life are foregrounded.",
  },
  {
    num: "6",
    title: "Yogas",
    sub: "Combinations",
    desc: "Named configurations of planets that confer specific results — wealth, power, wisdom, fame or hardship — depending on sign, house and active period.",
  },
];

const BHAVAS = [
  { num: 1,  sanskrit: "Tanu",   keywords: "Self, body, vitality" },
  { num: 2,  sanskrit: "Dhana",  keywords: "Wealth, family, speech" },
  { num: 3,  sanskrit: "Sahaja", keywords: "Courage, siblings, effort" },
  { num: 4,  sanskrit: "Sukha",  keywords: "Home, mother, comfort" },
  { num: 5,  sanskrit: "Putra",  keywords: "Intellect, children, romance" },
  { num: 6,  sanskrit: "Ari",    keywords: "Debt, disease, enemies" },
  { num: 7,  sanskrit: "Yuvati", keywords: "Marriage, partnership" },
  { num: 8,  sanskrit: "Randhra",keywords: "Longevity, transformation" },
  { num: 9,  sanskrit: "Dharma", keywords: "Fortune, father, guru" },
  { num: 10, sanskrit: "Karma",  keywords: "Career, status" },
  { num: 11, sanskrit: "Labha",  keywords: "Gains, networks" },
  { num: 12, sanskrit: "Vyaya",  keywords: "Loss, expense, moksha" },
];

const GRAHAS = [
  { glyph: "☉", name: "Sun",     sanskrit: "Surya",   keywords: "Soul, father, authority" },
  { glyph: "☽", name: "Moon",    sanskrit: "Chandra",  keywords: "Mind, mother, emotion" },
  { glyph: "♂", name: "Mars",    sanskrit: "Mangal",  keywords: "Energy, courage, conflict" },
  { glyph: "☿", name: "Mercury", sanskrit: "Budh",    keywords: "Intellect, speech, trade" },
  { glyph: "♃", name: "Jupiter", sanskrit: "Guru",    keywords: "Wisdom, fortune, children" },
  { glyph: "♀", name: "Venus",   sanskrit: "Shukra",  keywords: "Love, art, luxury" },
  { glyph: "♄", name: "Saturn",  sanskrit: "Shani",   keywords: "Discipline, karma, longevity" },
  { glyph: "☊", name: "Rahu",    sanskrit: "",        keywords: "Ambition, obsession, foreign" },
  { glyph: "☋", name: "Ketu",    sanskrit: "",        keywords: "Detachment, intuition, spiritual" },
];

const GLOSSARY = [
  {
    question: "Ayanamsa",
    answer:
      "The angular gap between the tropical and sidereal zodiacs, applied as a correction to shift planetary positions from the moving equinoctial point back to the fixed stars. The Lahiri ayanamsa — officially adopted by the Indian government in 1955 — currently sits near 23.85°, widening by roughly one degree every 72 years.",
  },
  {
    question: "Rashi",
    answer:
      "One of the twelve zodiac signs, each spanning exactly 30° of the ecliptic. In Jyotish, rashi names run from Mesha (Aries) through Meena (Pisces). The rashi that falls on the Lagna cusp at birth is called the janma lagna — the cornerstone of the entire chart.",
  },
  {
    question: "Dosha",
    answer:
      "A planetary affliction that introduces a specific imbalance in the chart. The most commonly discussed is Mangal Dosha — Mars placed in houses 1, 4, 7, 8 or 12 — which is said to create friction in partnerships if unaddressed. Most doshas carry specific remedies to mitigate their effects.",
  },
  {
    question: "Dasha / Antardasha",
    answer:
      "The Vimshottari Dasha divides life into a 120-year cycle of planetary periods. Each graha rules a major dasha of fixed length: Ketu 7 years, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17. Within each dasha, all nine planets in turn rule a sub-period called an antardasha, further dividing the themes in play.",
  },
  {
    question: "Muhurat",
    answer:
      "An auspicious window of time selected by aligning the five limbs of the Panchang — tithi, vara, nakshatra, yoga and karana — with the purpose at hand. Used for weddings, business launches, surgery, travel and any significant beginning. A good muhurat does not override karma; it places the action in the most supportive current available.",
  },
];

// ─── Static North Indian chart SVG (house numbers only) ──────────────────────

function StaticChart() {
  // Centers for house number labels — from HCENTER in kundli-engine
  const centers: Record<number, { x: number; y: number }> = {
    1:  { x: 160, y: 112 },
    2:  { x: 240, y:  80 },
    3:  { x: 290, y:  45 },
    4:  { x: 160, y:  45 },
    5:  { x:  30, y:  45 },
    6:  { x:  80, y:  80 },
    7:  { x: 160, y: 208 },
    8:  { x:  80, y: 240 },
    9:  { x:  30, y: 275 },
    10: { x: 160, y: 275 },
    11: { x: 290, y: 275 },
    12: { x: 240, y: 240 },
  };

  return (
    <div className="flex justify-center">
      <div
        className="overflow-hidden rounded-panel"
        style={{ border: "1.5px solid #ecd9bf", flexShrink: 0 }}
      >
        <svg
          viewBox="0 0 320 320"
          width="320"
          height="320"
          aria-label="North Indian kundli chart showing 12 house positions"
          style={{ display: "block" }}
        >
          {/* Background */}
          <defs>
            <radialGradient id="lcbg" cx="50%" cy="50%" r="70%">
              <stop offset="0%"   stopColor="#5a2e1c" />
              <stop offset="100%" stopColor="#3a1306" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="320" height="320" fill="url(#lcbg)" />

          {/* Grid lines */}
          <g stroke="#c89247" strokeWidth="0.8" opacity="0.7">
            <rect x="2" y="2" width="316" height="316" fill="none" stroke="#b4690e" strokeWidth="1.2" />
            <polygon points="160,40 280,160 160,280 40,160" fill="none" stroke="#c89247" strokeWidth="0.9" />
            <line x1="2"   y1="2"   x2="40"  y2="160" />
            <line x1="2"   y1="2"   x2="160" y2="40"  />
            <line x1="318" y1="2"   x2="280" y2="160" />
            <line x1="318" y1="2"   x2="160" y2="40"  />
            <line x1="318" y1="318" x2="280" y2="160" />
            <line x1="318" y1="318" x2="160" y2="280" />
            <line x1="2"   y1="318" x2="40"  y2="160" />
            <line x1="2"   y1="318" x2="160" y2="280" />
            <line x1="40"  y1="160" x2="280" y2="160" />
          </g>

          {/* House numbers */}
          {(Object.entries(centers) as [string, { x: number; y: number }][]).map(
            ([h, pos]) => (
              <text
                key={h}
                x={pos.x}
                y={pos.y + 6}
                textAnchor="middle"
                fontSize="18"
                fontWeight="600"
                fill="#ffc881"
                fontFamily="serif"
                opacity="0.9"
              >
                {h}
              </text>
            )
          )}
        </svg>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LearnPage() {
  return (
    <main>
      <LearnArticleSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home",  url: "https://astroprakash.com" },
          { name: "Learn", url: "https://astroprakash.com/learn" },
        ]}
      />
      {/* 1. Banner */}
      <PageBanner
        eyebrow="The Vedic Chart"
        title="Learn to read your kundli"
        highlightWord="kundli"
      />

      {/* 2. Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 pt-6">
        <Breadcrumb
          items={[
            { label: "Home",  href: "/" },
            { label: "Learn" },
          ]}
        />
      </div>

      {/* 3. Five layers, one map */}
      <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div
            className="grid gap-14 items-center grid-cols-1 lg:grid-cols-2"
          >
            {/* Left: list */}
            <div>
              <p className="eyebrow mb-3">The Vedic Chart</p>
              <h2
                className="font-display font-semibold text-ink mb-5"
                style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
              >
                Five layers, one map
              </h2>
              <p
                className="font-body text-muted mb-8"
                style={{ fontSize: "18px", lineHeight: 1.65 }}
              >
                Your kundli is a map of the sky at the moment of your birth. Five layers of meaning
                stack within it, each revealing a different dimension of your karma.
              </p>
              <ul className="space-y-5">
                {LAYERS.map(({ label, desc }) => (
                  <li key={label} className="flex gap-4">
                    <span
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "linear-gradient(160deg, #ffc881 6%, #b4690e 95%)" }}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 10 10" width="10" height="10">
                        <circle cx="5" cy="5" r="2" fill="#fff7ec" />
                      </svg>
                    </span>
                    <div>
                      <span
                        className="font-display font-semibold text-ink"
                        style={{ fontSize: "15px" }}
                      >
                        {label}
                      </span>
                      <span className="font-body text-muted" style={{ fontSize: "16px" }}>
                        {" — "}
                        {desc}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: static chart */}
            <StaticChart />
          </div>
        </div>
      </section>

      {/* 4. The grammar of a chart */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">The Vedic Chart</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              The grammar of a chart
            </h2>
          </div>

          <div
            className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {GRAMMAR_CARDS.map(({ num, title, sub, desc }) => (
              <div
                key={num}
                className="rounded-card border border-line bg-card"
                style={{ padding: "28px 24px" }}
              >
                {/* Number */}
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full mb-5"
                  style={{
                    background: "linear-gradient(160deg, #ffc881 6%, #b4690e 95%)",
                    fontFamily: "var(--font-display), serif",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#fff7ec",
                    letterSpacing: "0.02em",
                  }}
                >
                  {num}
                </div>

                {/* Title */}
                <h3
                  className="font-display font-semibold text-ink mb-1"
                  style={{ fontSize: "19px" }}
                >
                  {title}
                  {sub && (
                    <span className="font-normal text-muted" style={{ fontSize: "15px" }}>
                      {" · "}
                      {sub}
                    </span>
                  )}
                </h3>

                {/* Description */}
                <p
                  className="font-body text-muted"
                  style={{ fontSize: "16px", lineHeight: 1.65 }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The 12 Bhavas */}
      <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Houses</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              The 12 Bhavas
            </h2>
          </div>

          <div
            className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {BHAVAS.map(({ num, sanskrit, keywords }) => (
              <div
                key={num}
                className="rounded-card border border-line bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-sm"
                style={{ padding: "20px 20px" }}
              >
                <div className="flex items-start gap-4">
                  {/* House number */}
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background: "linear-gradient(160deg, #fdf2e1 0%, #fbe8c9 100%)",
                      border: "1px solid #e0c39a",
                      fontFamily: "var(--font-display), serif",
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#b4690e",
                    }}
                  >
                    {num}
                  </div>

                  <div>
                    <p
                      className="font-display font-semibold text-ink"
                      style={{ fontSize: "16px", marginBottom: "2px" }}
                    >
                      {sanskrit}
                    </p>
                    <p
                      className="font-body text-muted"
                      style={{ fontSize: "14px", lineHeight: 1.5 }}
                    >
                      {keywords}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/kundli"
              className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
            >
              See how these bhavas appear in your own chart →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. The 9 Grahas */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Planets</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              The 9 Grahas
            </h2>
          </div>

          <div
            className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {GRAHAS.map(({ glyph, name, sanskrit, keywords }) => (
              <div
                key={name}
                className="rounded-card border border-line bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-sm"
                style={{ padding: "22px 20px" }}
              >
                {/* Glyph */}
                <div
                  className="mb-3"
                  style={{
                    fontSize: "30px",
                    lineHeight: 1,
                    color: "#b4690e",
                    fontFamily: "serif",
                  }}
                >
                  {glyph}
                </div>

                {/* Name */}
                <p
                  className="font-display font-semibold text-ink"
                  style={{ fontSize: "17px", marginBottom: "2px" }}
                >
                  {name}
                  {sanskrit && (
                    <span
                      className="font-normal"
                      style={{ color: "#a87d59", fontSize: "14px" }}
                    >
                      {" · "}
                      {sanskrit}
                    </span>
                  )}
                </p>

                {/* Keywords */}
                <p
                  className="font-body text-muted"
                  style={{ fontSize: "14px", lineHeight: 1.5 }}
                >
                  {keywords}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/kundli"
              className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
            >
              See how these grahas are placed in your Janam Kundli →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Glossary */}
      <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Reference</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              Glossary
            </h2>
          </div>

          <div className="mx-auto max-w-[760px]">
            <Accordion items={GLOSSARY} />
          </div>
        </div>
      </section>

      {/* 8. CTA band */}
      <section className="py-8 px-4 sm:px-5 lg:px-7">
        <div
          className="mx-auto max-w-[1200px] rounded-hero text-center px-5 lg:px-8 py-11 lg:py-[72px]"
          style={{
            background:
              "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
          }}
        >
          <p className="eyebrow mb-4" style={{ color: "#5a2e1c" }}>
            Begin today
          </p>
          <h2
            className="font-display font-semibold mb-4"
            style={{ fontSize: "clamp(30px, 4.5vw, 48px)", color: "#3a1306" }}
          >
            Read your own chart first
          </h2>
          <p
            className="font-body mx-auto mb-10 max-w-[480px]"
            style={{ fontSize: "20px", color: "#4a1a08", lineHeight: 1.6 }}
          >
            Generate your free Janam Kundli and follow along with what you just learned.
          </p>
          <Link
            href="/kundli"
            className="inline-flex items-center justify-center rounded-btn px-8 py-3 font-display text-[13px] uppercase tracking-[0.14em] transition-all duration-200 hover:bg-[#3a1306] hover:text-[#ffc881]"
            style={{ border: "1.5px solid #3a1306", color: "#3a1306" }}
          >
            Cast my free kundli
          </Link>
        </div>
      </section>
    </main>
  );
}
