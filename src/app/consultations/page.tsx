import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES } from "@/lib/data";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumb } from "@/components/breadcrumb";
import { ServiceCard } from "@/components/service-card";
import { Accordion } from "@/components/accordion";
import {
  ConsultationsListSchema,
  ConsultationsFaqSchema,
  BreadcrumbSchema,
} from "@/components/schema";

export const metadata: Metadata = {
  title: "Vedic Astrology Consultations — Kundli Reading, Kundli Milan, Career & More | Astro Prakash Vedic",
  description:
    "Book a private birth chart reading with Acharya Prakash Vedic. Janam Kundli analysis, Kundli Milan for marriage, career & finance guidance, gemstone recommendation, Vastu and Muhurat consultations.",
  alternates: { canonical: "https://astroprakash.com/consultations" },
  openGraph: {
    title: "Vedic Astrology Consultations — Kundli Reading, Kundli Milan, Career & More | Astro Prakash Vedic",
    description:
      "Book a private birth chart reading with Acharya Prakash Vedic. Janam Kundli analysis, Kundli Milan for marriage, career & finance guidance, gemstone recommendation, Vastu and Muhurat consultations.",
    type: "website",
    siteName: "Astro Prakash Vedic",
    locale: "en_IN",
    url: "https://astroprakash.com/consultations",
    images: [{ url: "/og-default.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedic Astrology Consultations — Kundli Reading, Kundli Milan, Career & More | Astro Prakash Vedic",
    description:
      "Book a private birth chart reading with Acharya Prakash Vedic. Janam Kundli analysis, Kundli Milan for marriage, career & finance guidance, gemstone recommendation, Vastu and Muhurat consultations.",
    images: ["/og-default.jpg"],
  },
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const HOW_IT_WORKS = [
  {
    n: "1",
    title: "Pick & book",
    desc: "Choose a consultation, select a date and time that suits you, and share your birth details.",
  },
  {
    n: "2",
    title: "The reading",
    desc: "Meet Acharya Prakash Vedic by call, video or in person. He reads your chart live and answers your questions.",
  },
  {
    n: "3",
    title: "Your remedies",
    desc: "You leave with a recording, a written summary and a short, practical list of remedies — nothing more than you need.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do I need my exact birth time?",
    answer:
      "Yes, as precise as possible. The Lagna shifts roughly every two hours, and the entire house system is built on it. A birth certificate or hospital record is ideal. If you only have an approximate time, mention it when booking — we will work with what we have and note any uncertainty in the reading.",
  },
  {
    question: "Online or in person?",
    answer:
      "Most readings happen over a video or phone call and are recorded so you can revisit the session at any time. In-person visits are available at the Varanasi office by prior arrangement — contact us to schedule.",
  },
  {
    question: "What language is the reading in?",
    answer: "Hindi or English, whichever you're comfortable with.",
  },
  {
    question: "Will you tell me only good things?",
    answer:
      "No. Acharya Prakash Vedic's one rule is the truth, gently told. You will hear the full picture — difficult periods, doshas and all — but always alongside practical, proportionate remedies. Nothing is exaggerated for effect, and nothing that matters is left out.",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ConsultationsPage() {
  return (
    <main>
      <ConsultationsListSchema />
      <ConsultationsFaqSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home",          url: "https://astroprakash.com" },
          { name: "Consultations", url: "https://astroprakash.com/consultations" },
        ]}
      />
      {/* 1. Banner */}
      <PageBanner
        eyebrow="Consultations"
        title="Guidance for every juncture"
        highlightWord="juncture"
        subtitle="One-to-one readings of your own birth chart with Acharya Prakash Vedic — never a script, never fear-led. Choose what weighs on you."
      />

      {/* 2. Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 pt-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Consultations" },
          ]}
        />
      </div>

      {/* 3. Services grid */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div
            className="grid gap-6 grid-cols-1 lg:grid-cols-3"
          >
            {SERVICES.map((svc) => (
              <ServiceCard key={svc.slug} svc={svc} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">How it works</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              From booking to clarity
            </h2>
          </div>

          <div
            className="grid gap-6 grid-cols-1 lg:grid-cols-3"
          >
            {HOW_IT_WORKS.map(({ n, title, desc }) => (
              <div
                key={n}
                className="relative rounded-card border border-line bg-card"
                style={{ padding: "36px 30px" }}
              >
                {/* Step number */}
                <div
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-full font-display font-bold"
                  style={{
                    background:
                      "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
                    color: "#3a1306",
                    fontSize: "18px",
                  }}
                >
                  {n}
                </div>

                <h3
                  className="font-display font-semibold text-ink mb-3"
                  style={{ fontSize: "19px" }}
                >
                  {title}
                </h3>
                <p
                  className="font-body text-muted"
                  style={{ fontSize: "17px", lineHeight: 1.65 }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[760px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Before you book</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
            >
              Common questions
            </h2>
          </div>
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* 6. CTA band */}
      <section className="py-8 px-4 sm:px-5 lg:px-7">
        <div
          className="mx-auto max-w-[1200px] rounded-hero text-center px-5 lg:px-8 py-11 lg:py-[72px]"
          style={{
            background:
              "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
          }}
        >
          <p className="eyebrow mb-4" style={{ color: "#5a2e1c" }}>
            Not sure which to choose?
          </p>
          <h2
            className="font-display font-semibold mb-4"
            style={{ fontSize: "clamp(30px, 4.5vw, 48px)", color: "#3a1306" }}
          >
            Start with a Janam Kundli reading
          </h2>
          <p
            className="font-body mx-auto mb-10 max-w-[480px]"
            style={{ fontSize: "20px", color: "#4a1a08", lineHeight: 1.6 }}
          >
            The full birth-chart session is the foundation. Everything else builds on it.
          </p>
          <Link
            href="/service/janam-kundli"
            className="inline-flex items-center justify-center rounded-btn px-8 py-3 font-display text-[13px] uppercase tracking-[0.14em] transition-all duration-200 hover:bg-[#3a1306] hover:text-[#ffc881]"
            style={{ border: "1.5px solid #3a1306", color: "#3a1306" }}
          >
            Book your reading
          </Link>
        </div>
      </section>
    </main>
  );
}
