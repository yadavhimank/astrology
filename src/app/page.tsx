import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, ZODIAC, TITHI, VARA, YOGA, NAKSHATRA } from "@/lib/data";

export const metadata: Metadata = {
  title: "Divyadrishti — Vedic Astrology & Jyotish",
  description:
    "One-to-one Vedic astrology readings with Acharya Vivek Shastri. Free Janam Kundli, consultations, energised gemstones & rudraksha.",
};
import { computeChart } from "@/lib/kundli-engine";
import { KundliTool } from "@/components/kundli-tool";
import { ChartExplainerPanel } from "@/components/chart-explainer-panel";
import { ServiceCard } from "@/components/service-card";
import { ShopPreview } from "@/components/shop-preview";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fract(n: number) { return n - Math.floor(n); }

const HERO_STARS = Array.from({ length: 55 }, (_, i) => ({
  x:     fract(Math.sin(i * 127.1) * 43758.5453) * 100,
  y:     fract(Math.sin(i * 311.7) * 43758.5453) * 100,
  size:  0.5 + fract(Math.sin(i * 74.3) * 43758.5453) * 2,
  delay: fract(Math.sin(i * 53.1) * 43758.5453) * 4,
}));

const CHAKRA_SPOKES = Array.from({ length: 24 }, (_, i) => {
  const a = (i * 15 * Math.PI) / 180;
  return { c: Math.cos(a), s: Math.sin(a) };
});

const SAMPLE_CHART = computeChart({
  name: "Sample",
  date: "1996-08-15",
  time: "07:30",
  lat: 25.3176,
  lonE: 82.9739,
  tz: 5.5,
});

function getPanchang() {
  const now = new Date();
  const day = now.getDate();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const dow = now.getDay();
  return {
    tithi:     TITHI[(day + month - 2 + TITHI.length * 10) % TITHI.length],
    vara:      VARA[dow],
    nakshatra: NAKSHATRA[(day + month + Math.floor(year / 10)) % NAKSHATRA.length],
    yoga:      YOGA[(day + month) % YOGA.length],
    rahuKaal:  "04:30–06:00",
  };
}

// ─── Section: Hero ───────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative mx-2.5 sm:mx-3.5 lg:mx-5 mt-6 overflow-hidden rounded-hero py-14 lg:py-24"
      style={{
        background: "radial-gradient(ellipse 80% 120% at 50% 0%, #6b3a1e, #3a1306)",
      }}
    >
      {/* Starfield */}
      {HERO_STARS.map((s, i) => (
        <span
          key={i}
          className="pointer-events-none absolute rounded-full bg-[#ffc881]"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animation: `twinkle 4s ${s.delay.toFixed(2)}s ease-in-out infinite`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Full-background rotating Dharmachakra */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "max(130%, 130vh)",
            aspectRatio: "1 / 1",
          }}
        >
          <svg
            viewBox="0 0 800 800"
            width="100%"
            height="100%"
            style={{
              opacity: 0.10,
              animation: "mandala-spin 90s linear infinite",
              transformBox: "fill-box" as never,
              transformOrigin: "center",
            }}
          >
            {/* Outer double rim */}
            <circle cx="400" cy="400" r="382" fill="none" stroke="#ffc881" strokeWidth="3"/>
            <circle cx="400" cy="400" r="358" fill="none" stroke="#ffc881" strokeWidth="1"/>

            {/* 24 spokes */}
            {CHAKRA_SPOKES.map(({ c, s }, i) => (
              <line
                key={i}
                x1={400 + 58 * c}   y1={400 + 58 * s}
                x2={400 + 356 * c}  y2={400 + 356 * s}
                stroke="#c89247"    strokeWidth="1.4"
              />
            ))}

            {/* Dot at each spoke tip on the inner rim */}
            {CHAKRA_SPOKES.map(({ c, s }, i) => (
              <circle
                key={i}
                cx={400 + 358 * c}
                cy={400 + 358 * s}
                r="9"
                fill="none"
                stroke="#ffc881"
                strokeWidth="1.2"
              />
            ))}

            {/* Mid decorative ring */}
            <circle cx="400" cy="400" r="210" fill="none" stroke="#ffc881" strokeWidth="0.7" strokeDasharray="4 6"/>

            {/* 8 lotus petal arcs around hub */}
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                cx="400" cy="400" rx="17" ry="54"
                fill="none" stroke="#c89247" strokeWidth="0.9"
                transform={`rotate(${i * 45} 400 400)`}
              />
            ))}

            {/* Hub */}
            <circle cx="400" cy="400" r="58"  fill="none" stroke="#ffc881" strokeWidth="2.5"/>
            <circle cx="400" cy="400" r="34"  fill="none" stroke="#c89247" strokeWidth="1.2"/>
            <circle cx="400" cy="400" r="13"  fill="#ffc881" fillOpacity="0.5"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[860px] px-6 text-center">
        <p className="eyebrow mb-5" style={{ color: "#ffc881" }}>
          Jyotish Vidya · Since the Vedas
        </p>
        <h1
          className="font-display font-semibold text-cream leading-tight mb-6"
          style={{ fontSize: "clamp(40px, 7vw, 80px)" }}
        >
          Read the language of the{" "}
          <em className="font-body italic gold-text not-italic" style={{ fontStyle: "italic" }}>
            stars
          </em>
        </h1>
        <p
          className="font-body mx-auto mb-10 max-w-[620px]"
          style={{ fontSize: "20px", color: "#ecd0b0", lineHeight: 1.6 }}
        >
          Authentic Vedic astrology rooted in the sidereal sky. Decode your janam kundli, find your gemstone, and walk your dharma with clarity.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/kundli" className="btn btn-solid">
            Generate Free Kundli
          </Link>
          <Link href="/consultations" className="btn btn-light">
            Talk to an Astrologer
          </Link>
        </div>

        {/* Trust stats */}
        <div
          className="mt-12 flex flex-wrap justify-center gap-8 lg:gap-16 font-display text-[13px] uppercase tracking-[0.12em]"
          style={{ color: "#cda077" }}
        >
          <span>18+ Years of practice</span>
          <span style={{ color: "rgba(228,196,160,0.35)" }}>|</span>
          <span>40k Charts read</span>
          <span style={{ color: "rgba(228,196,160,0.35)" }}>|</span>
          <span>
            4.9<span style={{ color: "#e59a2e" }}>★</span> Across 6,200 reviews
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Panchang ───────────────────────────────────────────────────────

interface PanchangData {
  tithi: string; vara: string; nakshatra: string; yoga: string; rahuKaal: string;
}

function PanchangSection({ p }: { p: PanchangData }) {
  const cols = [
    { label: "Tithi",     value: p.tithi },
    { label: "Vara",      value: p.vara },
    { label: "Nakshatra", value: p.nakshatra },
    { label: "Yoga",      value: p.yoga },
    { label: "Rahu Kaal", value: p.rahuKaal },
  ];
  return (
    <section className="py-12 lg:py-20">
      <div className="text-center mb-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <p className="eyebrow mb-3">Aaj ka Panchang</p>
        <h2
          className="font-display font-semibold text-ink"
          style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
        >
          Today in the sidereal sky
        </h2>
      </div>

      <div
        className="w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent 0, black 80px, black calc(100% - 80px), transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0, black 80px, black calc(100% - 80px), transparent 100%)",
        }}
      >
        <div
          className="flex gap-4 animate-infinite-scroll"
          style={{ width: "max-content", paddingLeft: "1rem" }}
        >
          {[...cols, ...cols].map(({ label, value }, i) => (
            <div
              key={i}
              aria-hidden={i >= cols.length ? true : undefined}
              className="rounded-panel border border-line bg-card text-center py-8 px-8 shrink-0"
              style={{ width: "230px" }}
            >
              <p
                className="font-display text-[11px] uppercase tracking-[0.22em] mb-3"
                style={{ color: "#b4690e" }}
              >
                {label}
              </p>
              <p
                className="font-display font-semibold text-ink text-[22px]"
                style={{ lineHeight: 1.3 }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section: Services ───────────────────────────────────────────────────────

function ServicesSection() {
  return (
    <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Consultations</p>
          <h2
            className="font-display font-semibold text-ink mb-4"
            style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
          >
            Guidance for every juncture
          </h2>
          <p className="font-body text-muted mx-auto max-w-[680px]" style={{ fontSize: "20px" }}>
            Every session is a one-to-one reading of your birth chart, never a script. Choose what weighs on you.
          </p>
        </div>
        {/* Mobile: sticky stacking cards */}
        <div className="flex flex-col lg:hidden">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.slug}
              className="sticky"
              style={{ top: `${72 + i * 16}px`, zIndex: i + 1 }}
            >
              <div className="pb-3">
                <ServiceCard svc={svc} />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: regular grid */}
        <div className="hidden lg:grid gap-6 grid-cols-3">
          {SERVICES.map((svc) => (
            <ServiceCard key={svc.slug} svc={svc} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/consultations"
            className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
          >
            View all consultations →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Kundli Tool ────────────────────────────────────────────────────

function KundliToolSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">Free Tool</p>
          <h2
            className="font-display font-semibold text-ink mb-4"
            style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
          >
            Generate your Janam Kundli
          </h2>
          <p className="font-body text-muted mx-auto max-w-[680px]" style={{ fontSize: "20px" }}>
            Enter your birth details and we cast your sidereal Lagna chart instantly, in the North Indian style.
          </p>
        </div>
        <KundliTool />
      </div>
    </section>
  );
}

// ─── Section: Chart Explainer ─────────────────────────────────────────────────

const EXPLAINER_ITEMS = [
  { label: "Lagna",              desc: "Your ascendant — the sign rising at the moment of birth. The lens through which the entire chart is read." },
  { label: "12 Bhavas",          desc: "Twelve houses, each governing a domain of life from body and wealth to karma and liberation." },
  { label: "9 Grahas",           desc: "Nine planets — Sun through Saturn plus Rahu and Ketu — each carrying a distinct quality and agenda." },
  { label: "27 Nakshatras",      desc: "Lunar mansions that add fine-grain texture to every planet's placement, mood and timing." },
  { label: "Vimshottari Dasha",  desc: "A 120-year planetary period system that tracks which graha is active and what themes it brings forward." },
];

function ChartExplainerSection() {
  return (
    <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div
          className="grid gap-12 items-center grid-cols-1 lg:grid-cols-2"
        >
          <div>
            <p className="eyebrow mb-3">The Vedic Chart</p>
            <h2
              className="font-display font-semibold text-ink mb-5"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              What your kundli actually shows
            </h2>
            <p className="font-body text-muted mb-8" style={{ fontSize: "18px", lineHeight: 1.65 }}>
              Your kundli is a map of the sky at the moment of your birth. Five layers of meaning stack within it, each revealing a different dimension of your karma.
            </p>
            <ul className="space-y-5">
              {EXPLAINER_ITEMS.map(({ label, desc }) => (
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
                    <span className="font-display font-semibold text-ink" style={{ fontSize: "15px" }}>
                      {label}
                    </span>
                    <span className="font-body text-muted" style={{ fontSize: "16px" }}>
                      {" — "}{desc}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link
                href="/learn"
                className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
              >
                Learn to read your chart →
              </Link>
            </div>
          </div>

          <div>
            <ChartExplainerPanel chart={SAMPLE_CHART} />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Zodiac Strip ───────────────────────────────────────────────────

function ZodiacSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Rashifal</p>
          <h2
            className="font-display font-semibold text-ink mb-4"
            style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
          >
            Your sign today
          </h2>
          <p className="font-body text-muted mx-auto max-w-[680px]" style={{ fontSize: "20px" }}>
            A daily glance. For the real story, read your whole chart.
          </p>
        </div>
        <div
          className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {ZODIAC.map((sign) => (
            <div
              key={sign.name}
              className="rounded-card border border-line bg-card text-center transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-sm"
              style={{ padding: "22px 14px" }}
            >
              <div className="mb-2 font-body" style={{ fontSize: "26px", color: "#b4690e" }}>
                {sign.glyph}
              </div>
              <p
                className="font-display font-semibold text-ink mb-0.5"
                style={{ fontSize: "13px", letterSpacing: "0.04em" }}
              >
                {sign.name}
              </p>
              <p className="font-body text-muted2 mb-2" style={{ fontSize: "11px" }}>
                {sign.dates}
              </p>
              <p className="font-body italic" style={{ fontSize: "13px", color: "#6a4520", lineHeight: 1.4 }}>
                &ldquo;{sign.vibe}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section: Shop Preview ───────────────────────────────────────────────────


// ─── Section: Testimonials ───────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    quote:  "He read my dasha to the month. The career shift he predicted for 2024 happened almost on cue.",
    author: "Rohan M., Pune",
  },
  {
    quote:  "Our kundli milan session was honest, not sugar-coated. The remedies brought real calm to the family.",
    author: "Sneha & Arjun, Delhi",
  },
  {
    quote:  "The yellow sapphire he recommended came certified, and I felt the difference within weeks.",
    author: "Lakshmi V., Chennai",
  },
];

function TestimonialsSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">In their words</p>
          <h2
            className="font-display font-semibold text-ink"
            style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
          >
            Trusted across generations
          </h2>
        </div>
        <div
          className="grid gap-6 grid-cols-1 lg:grid-cols-3"
        >
          {TESTIMONIALS.map(({ quote, author }) => (
            <div
              key={author}
              className="rounded-card border border-line bg-card"
              style={{ padding: "34px 30px" }}
            >
              <p
                className="font-body italic text-ink2 mb-6"
                style={{ fontSize: "18px", lineHeight: 1.65 }}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                  style={{ background: "linear-gradient(135deg, #fdf2e1, #fbe8c9)" }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#b4690e" strokeWidth="1.5">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </div>
                <span
                  className="font-display text-[12px] uppercase tracking-[0.1em]"
                  style={{ color: "#b4690e" }}
                >
                  {author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section: About ──────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div
          className="grid gap-14 items-center grid-cols-1 lg:grid-cols-[1fr_1.4fr]"
        >
          {/* Portrait placeholder */}
          <div
            className="mx-auto w-full max-w-[360px]"
            style={{
              aspectRatio: "3 / 4",
              backgroundImage: "repeating-linear-gradient(45deg, #f6dcb6 11px, #fbe8c9 22px)",
              border: "1px solid #e0c39a",
              borderRadius: "10px",
            }}
            role="img"
            aria-label="Portrait of Acharya Vivek Shastri"
          />

          {/* Bio */}
          <div>
            <p className="eyebrow mb-3">The Astrologer</p>
            <h2
              className="font-display font-semibold text-ink mb-6"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              Acharya Vivek Shastri
            </h2>
            <p className="font-body text-muted mb-5" style={{ fontSize: "18px", lineHeight: 1.7 }}>
              A third-generation jyotishi trained in the Parashari tradition, Acharya Vivek has spent eighteen years reading charts with one rule: the truth, gently told.
            </p>
            <p className="font-body text-muted" style={{ fontSize: "18px", lineHeight: 1.7 }}>
              His practice blends classical texts, the Brihat Parashara Hora Shastra and Phaladeepika, with a grounded, practical voice. No fear, no upselling, only clarity and a path forward.
            </p>
            <div className="mt-8 flex flex-wrap items-start gap-6">
              {[
                { stat: "18+",    label: "Years of practice" },
                { stat: "40k",    label: "Charts read" },
                { stat: "4.9★",   label: "Across 6,200 reviews", star: true },
              ].map(({ stat, label, star }) => (
                <div key={label}>
                  <p
                    className="font-display font-semibold text-ink"
                    style={{ fontSize: "28px" }}
                  >
                    {star
                      ? <>{stat.replace("★", "")}<span style={{ color: "#e59a2e" }}>★</span></>
                      : stat}
                  </p>
                  <p className="font-body text-muted" style={{ fontSize: "14px" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: CTA Band ───────────────────────────────────────────────────────

function CtaBandSection() {
  return (
    <section className="py-8 px-4 sm:px-5 lg:px-7">
      <div
        className="mx-auto max-w-[1200px] rounded-hero text-center px-5 lg:px-8 py-11 lg:py-[72px]"
        style={{
          background: "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
        }}
      >
        <p className="eyebrow mb-4" style={{ color: "#5a2e1c" }}>
          Begin today
        </p>
        <h2
          className="font-display font-semibold mb-4"
          style={{ fontSize: "clamp(30px, 4.5vw, 48px)", color: "#3a1306" }}
        >
          Your chart is already written
        </h2>
        <p
          className="font-body mx-auto mb-10 max-w-[540px]"
          style={{ fontSize: "20px", color: "#4a1a08", lineHeight: 1.6 }}
        >
          Let us help you read it. Book a private consultation with Acharya Vivek.
        </p>
        <Link
          href="/consultations"
          className="inline-flex items-center justify-center rounded-btn px-8 py-3 font-display text-[13px] uppercase tracking-[0.14em] transition-all duration-200 hover:bg-[#3a1306] hover:text-[#ffc881]"
          style={{ border: "1.5px solid #3a1306", color: "#3a1306" }}
        >
          Book your reading
        </Link>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const panchang = getPanchang();
  return (
    <main>
      <HeroSection />
      <PanchangSection p={panchang} />
      <ServicesSection />
      <KundliToolSection />
      <ChartExplainerSection />
      <ZodiacSection />
      <ShopPreview />
      <TestimonialsSection />
      <AboutSection />
      <CtaBandSection />
    </main>
  );
}
