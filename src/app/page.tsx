import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, TITHI, VARA, YOGA, NAKSHATRA } from "@/lib/data";

export const metadata: Metadata = {
  title:
    "Astro Prakash Vedic — Accurate Vedic Predictions | Kundli, Gemstones & Consultations",
  description:
    "Accurate Vedic astrology by Acharya Prakash Vedic. Get your free Janam Kundli, book a one-to-one consultation, and shop lab-certified gemstones & rudraksha.",
  alternates: { canonical: "https://astroprakash.com" },
  openGraph: {
    title:
      "Astro Prakash Vedic — Accurate Vedic Predictions | Kundli, Gemstones & Consultations",
    description:
      "Accurate Vedic astrology by Acharya Prakash Vedic. Get your free Janam Kundli, book a one-to-one consultation, and shop lab-certified gemstones & rudraksha.",
    type: "website",
    siteName: "Astro Prakash Vedic",
    locale: "en_IN",
    url: "https://astroprakash.com",
    images: [{ url: "/og-default.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Astro Prakash Vedic — Accurate Vedic Predictions | Kundli, Gemstones & Consultations",
    description:
      "Accurate Vedic astrology by Acharya Prakash Vedic. Get your free Janam Kundli, book a one-to-one consultation, and shop lab-certified gemstones & rudraksha.",
    images: ["/og-default.jpg"],
  },
};
import { computeChart } from "@/lib/kundli-engine";
import { ChartExplainerPanel } from "@/components/chart-explainer-panel";
import { ServiceCard } from "@/components/service-card";
import { LazyKundliTool } from "@/components/lazy-kundli-tool";
import { LazyBelowFold } from "@/components/lazy-below-fold";
import {
  OrganizationSchema,
  WebSiteSchema,
  SiteNavigationSchema,
} from "@/components/schema";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fract(n: number) {
  return n - Math.floor(n);
}

const HERO_STARS = Array.from({ length: 55 }, (_, i) => ({
  x: fract(Math.sin(i * 127.1) * 43758.5453) * 100,
  y: fract(Math.sin(i * 311.7) * 43758.5453) * 100,
  size: 0.5 + fract(Math.sin(i * 74.3) * 43758.5453) * 2,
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
    tithi: TITHI[(day + month - 2 + TITHI.length * 10) % TITHI.length],
    vara: VARA[dow],
    nakshatra:
      NAKSHATRA[(day + month + Math.floor(year / 10)) % NAKSHATRA.length],
    yoga: YOGA[(day + month) % YOGA.length],
    rahuKaal: "04:30–06:00",
  };
}

// ─── Section: Hero ───────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative mx-2.5 sm:mx-3.5 lg:mx-5 mt-6 overflow-hidden rounded-hero py-14 lg:py-24"
      style={{
        background:
          "radial-gradient(ellipse 80% 120% at 50% 0%, #6b3a1e, #3a1306)",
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
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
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
              opacity: 0.1,
              animation: "mandala-spin 90s linear infinite",
              transformBox: "fill-box" as never,
              transformOrigin: "center",
            }}
          >
            {/* Outer double rim */}
            <circle
              cx="400"
              cy="400"
              r="382"
              fill="none"
              stroke="#ffc881"
              strokeWidth="3"
            />
            <circle
              cx="400"
              cy="400"
              r="358"
              fill="none"
              stroke="#ffc881"
              strokeWidth="1"
            />

            {/* 24 spokes */}
            {CHAKRA_SPOKES.map(({ c, s }, i) => (
              <line
                key={i}
                x1={400 + 58 * c}
                y1={400 + 58 * s}
                x2={400 + 356 * c}
                y2={400 + 356 * s}
                stroke="#c89247"
                strokeWidth="1.4"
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
            <circle
              cx="400"
              cy="400"
              r="210"
              fill="none"
              stroke="#ffc881"
              strokeWidth="0.7"
              strokeDasharray="4 6"
            />

            {/* 8 lotus petal arcs around hub */}
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                cx="400"
                cy="400"
                rx="17"
                ry="54"
                fill="none"
                stroke="#c89247"
                strokeWidth="0.9"
                transform={`rotate(${i * 45} 400 400)`}
              />
            ))}

            {/* Hub */}
            <circle
              cx="400"
              cy="400"
              r="58"
              fill="none"
              stroke="#ffc881"
              strokeWidth="2.5"
            />
            <circle
              cx="400"
              cy="400"
              r="34"
              fill="none"
              stroke="#c89247"
              strokeWidth="1.2"
            />
            <circle cx="400" cy="400" r="13" fill="#ffc881" fillOpacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[860px] px-6 text-center">
        <p className="eyebrow mb-5" style={{ color: "#ffc881" }}>
          Astro Prakash Vedic · Jyotish Vidya
        </p>
        <h1
          className="font-display font-semibold text-cream leading-tight mb-6"
          style={{ fontSize: "clamp(40px, 7vw, 80px)" }}
        >
          Accurate Predictions for Love,{" "}
          <em
            className="font-body italic gold-text not-italic"
            style={{ fontStyle: "italic" }}
          >
            Career
          </em>{" "}
          & More
        </h1>
        <p
          className="font-body mx-auto mb-10 max-w-[620px]"
          style={{ fontSize: "20px", color: "#ecd0b0", lineHeight: 1.6 }}
        >
          Feeling stuck in life or lost about your future? Astro Prakash Vedic
          provides accurate Vedic Kundli reports that reveal the answers hidden
          in your Janam Kundli and help you understand when your luck will
          improve.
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
  tithi: string;
  vara: string;
  nakshatra: string;
  yoga: string;
  rahuKaal: string;
}

function PanchangSection({ p }: { p: PanchangData }) {
  const cols = [
    { label: "Tithi", value: p.tithi },
    { label: "Vara", value: p.vara },
    { label: "Nakshatra", value: p.nakshatra },
    { label: "Yoga", value: p.yoga },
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
          maskImage:
            "linear-gradient(to right, transparent 0, black 80px, black calc(100% - 80px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, black 80px, black calc(100% - 80px), transparent 100%)",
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
          <p
            className="font-body text-muted mx-auto max-w-[680px]"
            style={{ fontSize: "20px" }}
          >
            Every session is a one-to-one reading of your birth chart, never a
            script. Choose what weighs on you.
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
          <p
            className="font-body text-muted mx-auto max-w-[680px] mb-4"
            style={{ fontSize: "20px" }}
          >
            Are you seeking accurate predictions for love, career, and more? Are
            you feeling stuck in life or lost about your future? Wondering why
            things don&apos;t go right? Astro Prakash Vedic&apos;s accurate
            Kundli report reveals the answers hidden in your Janam Kundli or
            birth chart and shows when your luck will improve.
          </p>
          <p
            className="font-body text-muted mx-auto max-w-[680px]"
            style={{ fontSize: "18px" }}
          >
            Enter your birth details and we cast your sidereal Lagna chart
            instantly, in the North Indian style.
          </p>
        </div>
        <LazyKundliTool />
      </div>
    </section>
  );
}

// ─── Section: Chart Explainer ─────────────────────────────────────────────────

const EXPLAINER_ITEMS = [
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

function ChartExplainerSection() {
  return (
    <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div className="grid gap-12 items-center grid-cols-1 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">The Vedic Chart</p>
            <h2
              className="font-display font-semibold text-ink mb-5"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              What your kundli actually shows
            </h2>
            <p
              className="font-body text-muted mb-8"
              style={{ fontSize: "18px", lineHeight: 1.65 }}
            >
              Your kundli is a map of the sky at the moment of your birth. Five
              layers of meaning stack within it, each revealing a different
              dimension of your karma.
            </p>
            <ul className="space-y-5">
              {EXPLAINER_ITEMS.map(({ label, desc }) => (
                <li key={label} className="flex gap-4">
                  <span
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background:
                        "linear-gradient(160deg, #ffc881 6%, #b4690e 95%)",
                    }}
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
                    <span
                      className="font-body text-muted"
                      style={{ fontSize: "16px" }}
                    >
                      {" — "}
                      {desc}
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

// ─── Section: Shop Preview ───────────────────────────────────────────────────
// (loaded dynamically below)

// ─── Section: About ──────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
        <div className="grid gap-14 items-center grid-cols-1 lg:grid-cols-[1fr_1.4fr]">
          {/* Portrait placeholder */}
          <div
            className="mx-auto w-full max-w-[360px]"
            style={{
              aspectRatio: "3 / 4",
              backgroundImage:
                "repeating-linear-gradient(45deg, #f6dcb6 11px, #fbe8c9 22px)",
              border: "1px solid #e0c39a",
              borderRadius: "10px",
            }}
            role="img"
            aria-label="Portrait of Acharya Prakash Vedic"
          />

          {/* Bio */}
          <div>
            <p className="eyebrow mb-3">The Astrologer</p>
            <h2
              className="font-display font-semibold text-ink mb-6"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              Acharya Prakash Vedic
            </h2>
            <p
              className="font-body text-muted mb-5"
              style={{ fontSize: "18px", lineHeight: 1.7 }}
            >
              Trained in the classical Parashari tradition, Acharya Prakash
              Vedic reads charts with one guiding principle: the truth,
              practically told. His Vedic Kundli readings reveal what is hidden
              in your birth chart and show you when your luck will turn.
            </p>
            <p
              className="font-body text-muted"
              style={{ fontSize: "18px", lineHeight: 1.7 }}
            >
              Whether the question is love, career or a life at a crossroads,
              his practice blends classical texts — the Brihat Parashara Hora
              Shastra and Phaladeepika — with grounded, actionable remedies. No
              fear, no upselling, only clarity.
            </p>
            <div className="mt-8 flex flex-wrap items-start gap-6">
              {[
                { stat: "18+", label: "Years of practice" },
                { stat: "40k", label: "Charts read" },
                { stat: "4.9★", label: "Across 6,200 reviews", star: true },
              ].map(({ stat, label, star }) => (
                <div key={label}>
                  <p
                    className="font-display font-semibold text-ink"
                    style={{ fontSize: "28px" }}
                  >
                    {star ? (
                      <>
                        {stat.replace("★", "")}
                        <span style={{ color: "#e59a2e" }}>★</span>
                      </>
                    ) : (
                      stat
                    )}
                  </p>
                  <p
                    className="font-body text-muted"
                    style={{ fontSize: "14px" }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/consultations"
                className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
              >
                Book a consultation with Acharya Prakash Vedic →
              </Link>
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
          Your chart is already written
        </h2>
        <p
          className="font-body mx-auto mb-10 max-w-[540px]"
          style={{ fontSize: "20px", color: "#4a1a08", lineHeight: 1.6 }}
        >
          Let us help you read it. Book a private consultation with Acharya
          Prakash Vedic.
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
      <OrganizationSchema />
      <WebSiteSchema />
      <SiteNavigationSchema />
      <HeroSection />
      <PanchangSection p={panchang} />
      <ServicesSection />
      <KundliToolSection />
      <ChartExplainerSection />
      <LazyBelowFold />
      <AboutSection />
      <CtaBandSection />
    </main>
  );
}
