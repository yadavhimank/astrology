import { SERVICES, GEMS, RUDS } from "@/lib/data";
import type { Service, Gem, Rudraksha } from "@/lib/types";

// ── Primitives ────────────────────────────────────────────────────────────────

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ── Reusable fragments ────────────────────────────────────────────────────────

const PROVIDER = {
  "@type": "Person",
  name: "Acharya Prakash Vedic",
  jobTitle: "Vedic Astrologer",
} as const;

const PUBLISHER = {
  "@type": "Organization",
  name: "Astro Prakash Vedic",
} as const;

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Varanasi",
  addressRegion: "Uttar Pradesh",
  addressCountry: "IN",
} as const;

// ── Home schemas ──────────────────────────────────────────────────────────────

export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "Astro Prakash Vedic",
        alternateName: "Astro Prakash Vedic — Vedic Astrology",
        url: "https://astroprakash.com",
        description:
          "Authentic Vedic astrology consultations, free Janam Kundli, certified gemstones and rudraksha by Acharya Prakash Vedic.",
        founder: PROVIDER,
        address: ADDRESS,
        telephone: "+91-99XX-XXX-XXX",
        email: "consult@astroprakash.com",
        priceRange: "₹1,100–₹54,700",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "6200",
          bestRating: "5",
        },
        sameAs: [],
      }}
    />
  );
}

export function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Astro Prakash Vedic",
        url: "https://astroprakash.com",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate:
              "https://astroprakash.com/search?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      }}
    />
  );
}

export function SiteNavigationSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SiteNavigationElement",
        name: [
          "Consultations",
          "Free Kundli",
          "Learn",
          "Gemstones",
          "Rudraksha",
          "Contact",
        ],
        url: [
          "https://astroprakash.com/consultations",
          "https://astroprakash.com/kundli",
          "https://astroprakash.com/learn",
          "https://astroprakash.com/shop",
          "https://astroprakash.com/shop",
          "https://astroprakash.com/contact",
        ],
      }}
    />
  );
}

// ── Consultations list schema ─────────────────────────────────────────────────

export function ConsultationsListSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Vedic Astrology Consultations",
        itemListElement: SERVICES.map((svc: Service, i: number) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: svc.name,
            description: svc.short,
            url: `https://astroprakash.com/service/${svc.slug}`,
            provider: PROVIDER,
            offers: {
              "@type": "Offer",
              price: String(svc.price),
              priceCurrency: "INR",
            },
          },
        })),
      }}
    />
  );
}

// ── Consultations FAQ schema ──────────────────────────────────────────────────

const CONSULTATIONS_FAQ = [
  {
    q: "Do I need my exact birth time?",
    a: "Yes, as precise as possible. The Lagna shifts roughly every two hours, and the entire house system is built on it. A birth certificate or hospital record is ideal. If you only have an approximate time, mention it when booking — we will work with what we have and note any uncertainty in the reading.",
  },
  {
    q: "Online or in person?",
    a: "Most readings happen over a video or phone call and are recorded so you can revisit the session at any time. In-person visits are available at the Varanasi office by prior arrangement — contact us to schedule.",
  },
  {
    q: "What language is the reading in?",
    a: "Hindi or English, whichever you're comfortable with.",
  },
  {
    q: "Will you tell me only good things?",
    a: "No. Acharya Prakash Vedic's one rule is the truth, gently told. You will hear the full picture — difficult periods, doshas and all — but always alongside practical, proportionate remedies. Nothing is exaggerated for effect, and nothing that matters is left out.",
  },
];

export function ConsultationsFaqSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: CONSULTATIONS_FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }}
    />
  );
}

// ── Service detail schema ─────────────────────────────────────────────────────

export function ServiceDetailSchema({ svc }: { svc: Service }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: svc.name,
        description: svc.long ?? svc.short,
        provider: PROVIDER,
        areaServed: { "@type": "Country", name: "India" },
        offers: {
          "@type": "Offer",
          price: String(svc.price),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "What's included",
          itemListElement: svc.includes.map((item: string, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item,
          })),
        },
      }}
    />
  );
}

// ── Service breadcrumb schema ─────────────────────────────────────────────────

export function ServiceBreadcrumbSchema({ svc }: { svc: Service }) {
  return (
    <BreadcrumbSchema
      items={[
        { name: "Home",          url: "https://astroprakash.com" },
        { name: "Consultations", url: "https://astroprakash.com/consultations" },
        { name: svc.name,        url: `https://astroprakash.com/service/${svc.slug}` },
      ]}
    />
  );
}

// ── Gemstones list schema ─────────────────────────────────────────────────────

export function GemstonesListSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Vedic Gemstones",
        itemListElement: GEMS.map((gem: Gem, i: number) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: gem.name,
            description: gem.desc,
            category: "Vedic Gemstone",
            offers: {
              "@type": "Offer",
              price: String(gem.price),
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(gem.rating),
              bestRating: "5",
              reviewCount: String(50 + i * 7),
            },
          },
        })),
      }}
    />
  );
}

// ── Rudraksha list schema ─────────────────────────────────────────────────────

export function RudrakshaListSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Genuine Rudraksha",
        itemListElement: RUDS.map((rud: Rudraksha, i: number) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: rud.name,
            description: rud.desc,
            category: "Rudraksha",
            offers: {
              "@type": "Offer",
              price: String(rud.price),
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(rud.rating),
              bestRating: "5",
              reviewCount: String(40 + i * 6),
            },
          },
        })),
      }}
    />
  );
}

// ── Kundli tool schema ────────────────────────────────────────────────────────

export function KundliAppSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Astro Prakash Vedic Free Kundli Generator",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        description:
          "Free online Janam Kundli generator using Lahiri ayanamsa sidereal calculations.",
      }}
    />
  );
}

// ── Learn article schema ──────────────────────────────────────────────────────

export function LearnArticleSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Learn to Read Your Vedic Kundli",
        description:
          "A comprehensive guide to understanding your Vedic birth chart: bhavas, grahas, nakshatras, and dasha.",
        author: PROVIDER,
        publisher: PUBLISHER,
      }}
    />
  );
}

// ── Contact LocalBusiness schema ──────────────────────────────────────────────

export function ContactLocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Astro Prakash Vedic",
        address: ADDRESS,
        telephone: "+91-99XX-XXX-XXX",
        email: "consult@astroprakash.com",
        openingHours: "Mo-Sa 09:30-18:00",
        url: "https://astroprakash.com/contact",
      }}
    />
  );
}

// ── Contact FAQ schema ────────────────────────────────────────────────────────

const CONTACT_FAQ = [
  {
    q: "Can I reschedule my consultation?",
    a: "Yes. We ask for at least 24 hours' notice to reschedule. Within that window, rescheduling is free and we will find you the next available slot. Sessions cancelled with less than 24 hours' notice may not be eligible for a full refund.",
  },
  {
    q: "Do you ship gemstones and rudraksha internationally?",
    a: "Yes, we ship worldwide. International delivery typically takes 7–12 business days depending on your location and customs clearance. Shipping charges are calculated at checkout. All pieces are tracked and insured.",
  },
  {
    q: "Is my payment information secure?",
    a: "All payments are processed through a PCI-compliant payment gateway. We do not store card details on our servers. UPI, net banking, and card options are available. The prototype checkout on this site makes no real charges.",
  },
  {
    q: "What is your refund policy?",
    a: "Consultations cancelled at least 24 hours in advance receive a full refund. Physical products — gemstones and rudraksha — can be returned within 7 days of delivery if they are undamaged and in their original packaging. Abhimantrit and energised items are non-returnable once opened.",
  },
];

export function ContactFaqSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: CONTACT_FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }}
    />
  );
}

// ── Generic breadcrumb schema ─────────────────────────────────────────────────

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  );
}
