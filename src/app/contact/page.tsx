import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumb } from "@/components/breadcrumb";
import { Accordion } from "@/components/accordion";
import { ContactForm } from "@/components/contact-form";
import {
  ContactLocalBusinessSchema,
  ContactFaqSchema,
  BreadcrumbSchema,
} from "@/components/schema";

export const metadata: Metadata = {
  title: "Contact Astro Prakash Vedic — Vedic Astrology Consultation Queries",
  description:
    "Get in touch with Acharya Prakash Vedic. Questions about bookings, orders, gemstones, or your kundli? We respond within one working day.",
  alternates: { canonical: "https://astroprakash.com/contact" },
  openGraph: {
    title: "Contact Astro Prakash Vedic — Vedic Astrology Consultation Queries",
    description:
      "Get in touch with Acharya Prakash Vedic. Questions about bookings, orders, gemstones, or your kundli? We respond within one working day.",
    type: "website",
    siteName: "Astro Prakash Vedic",
    locale: "en_IN",
    url: "https://astroprakash.com/contact",
    images: [{ url: "/og-default.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Astro Prakash Vedic — Vedic Astrology Consultation Queries",
    description:
      "Get in touch with Acharya Prakash Vedic. Questions about bookings, orders, gemstones, or your kundli? We respond within one working day.",
    images: ["/og-default.jpg"],
  },
};

// ─── Info cards ───────────────────────────────────────────────────────────────

const INFO_CARDS = [
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <circle cx="20" cy="20" r="17" stroke="#c89247" strokeWidth="1.3" />
        <path
          d="M15 14 C15 14 13 16 14 18 C15 21 18 23 20 24 C22 25 25 26 27 24 C29 22 28 20 28 20 L25 19 L24 21 C24 21 22 21 20 19 C18 17 18 15 18 15 L20 14 Z"
          stroke="#c89247"
          strokeWidth="1.2"
          fill="none"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Phone",
    lines: ["+91 99XX XXX XXX", "Mon–Sat 9:30 AM – 6:00 PM IST"],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <rect x="6" y="10" width="28" height="20" rx="3" stroke="#c89247" strokeWidth="1.3" />
        <path d="M6 13 L20 22 L34 13" stroke="#c89247" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: "Email",
    lines: ["consult@astroprakash.com", "We reply within 24 hours"],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <path
          d="M20 6 C14 6 10 11 10 16 C10 23 20 34 20 34 C20 34 30 23 30 16 C30 11 26 6 20 6Z"
          stroke="#c89247"
          strokeWidth="1.3"
          fill="none"
        />
        <circle cx="20" cy="16" r="3.5" stroke="#c89247" strokeWidth="1.2" />
      </svg>
    ),
    title: "Varanasi study",
    lines: ["By appointment only"],
  },
];

// ─── Map placeholder ──────────────────────────────────────────────────────────

function MapPlaceholder() {
  return (
    <div
      className="relative overflow-hidden rounded-panel"
      style={{
        aspectRatio: "16 / 9",
        backgroundImage:
          "repeating-linear-gradient(45deg, #3a1306 0px, #3a1306 11px, #5a2e1c 11px, #5a2e1c 22px)",
        border: "1px solid #7a4a2a",
      }}
      role="img"
      aria-label="Varanasi office location — map placeholder"
    >
      {/* Centred map pin */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <svg viewBox="0 0 48 64" width="36" height="48" fill="none">
          <path
            d="M24 4 C13 4 5 13 5 22 C5 35 24 60 24 60 C24 60 43 35 43 22 C43 13 35 4 24 4Z"
            fill="#b4690e"
            fillOpacity="0.7"
            stroke="#ffc881"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="22" r="7" fill="#ffc881" fillOpacity="0.9" />
        </svg>
        <p
          className="font-display text-[11px] uppercase tracking-[0.16em] text-center"
          style={{ color: "#ffc881", opacity: 0.75 }}
        >
          Varanasi, Uttar Pradesh
        </p>
      </div>
    </div>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

const FAQ = [
  {
    question: "Can I reschedule my consultation?",
    answer:
      "Yes. We ask for at least 24 hours' notice to reschedule. Within that window, rescheduling is free and we will find you the next available slot. Sessions cancelled with less than 24 hours' notice may not be eligible for a full refund.",
  },
  {
    question: "Do you ship gemstones and rudraksha internationally?",
    answer:
      "Yes, we ship worldwide. International delivery typically takes 7–12 business days depending on your location and customs clearance. Shipping charges are calculated at checkout. All pieces are tracked and insured.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "All payments are processed through a PCI-compliant payment gateway. We do not store card details on our servers. UPI, net banking, and card options are available. The prototype checkout on this site makes no real charges.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Consultations cancelled at least 24 hours in advance receive a full refund. Physical products — gemstones and rudraksha — can be returned within 7 days of delivery if they are undamaged and in their original packaging. Abhimantrit and energised items are non-returnable once opened.",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <main>
      <ContactLocalBusinessSchema />
      <ContactFaqSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home",    url: "https://astroprakash.com" },
          { name: "Contact", url: "https://astroprakash.com/contact" },
        ]}
      />
      {/* 1. Banner */}
      <PageBanner
        eyebrow="Get in touch"
        title="Speak with us"
        highlightWord="us"
        subtitle="Questions about a reading, an order, or just curious? We respond within one working day."
      />

      {/* 2. Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 pt-6">
        <Breadcrumb
          items={[
            { label: "Home",    href: "/" },
            { label: "Contact" },
          ]}
        />
      </div>

      {/* 3. Two-column: form + info */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div
            className="grid gap-14 items-start grid-cols-1 lg:grid-cols-2"
          >
            {/* Left — Form */}
            <div>
              <p className="eyebrow mb-3">Write to us</p>
              <h2
                className="font-display font-semibold text-ink mb-3"
                style={{ fontSize: "clamp(26px, 3.5vw, 38px)" }}
              >
                Send a message
              </h2>
              <p className="font-body text-muted mb-8" style={{ fontSize: "15px" }}>
                Or{" "}
                <Link href="/consultations" className="text-amber hover:text-ink transition-colors underline underline-offset-2">
                  book a Vedic astrology consultation directly
                </Link>
                {" "}— no message needed.
              </p>
              <ContactForm />
            </div>

            {/* Right — Info cards + map */}
            <div className="flex flex-col gap-5">
              {/* Info cards */}
              {INFO_CARDS.map(({ icon, title, lines }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-card border border-line bg-card"
                  style={{ padding: "22px 20px" }}
                >
                  <div className="shrink-0 mt-0.5">{icon}</div>
                  <div>
                    <p
                      className="font-display font-semibold text-ink mb-1"
                      style={{ fontSize: "16px" }}
                    >
                      {title}
                    </p>
                    {lines.map(line => (
                      <p
                        key={line}
                        className="font-body text-muted"
                        style={{ fontSize: "15px", lineHeight: 1.5 }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <MapPlaceholder />
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Before you write</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(28px, 4vw, 42px)" }}
            >
              Common questions
            </h2>
          </div>

          <div className="mx-auto max-w-[760px]">
            <Accordion items={FAQ} />
          </div>
        </div>
      </section>
    </main>
  );
}
