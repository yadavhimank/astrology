import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { inr } from "@/lib/helpers";
import { Breadcrumb } from "@/components/breadcrumb";
import { BookingFlow } from "@/components/booking-flow";
import { ServiceDetailSchema, ServiceBreadcrumbSchema } from "@/components/schema";

// ─── Related services map ─────────────────────────────────────────────────────

const RELATED: Record<string, [string, string]> = {
  "janam-kundli":   ["kundli-milan",     "career-finance"],
  "kundli-milan":   ["janam-kundli",     "gemstone"],
  "career-finance": ["janam-kundli",     "muhurat"],
  "gemstone":       ["janam-kundli",     "vastu"],
  "vastu":          ["gemstone",         "muhurat"],
  "muhurat":        ["career-finance",   "janam-kundli"],
};

// ─── Static params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return { title: "Service — Astro Prakash Vedic" };
  const title = `${svc.name} — Vedic Astrology Consultation | Astro Prakash Vedic`;
  const description = `${svc.short} Book a ${svc.duration} session with Acharya Prakash Vedic. ₹${svc.price.toLocaleString("en-IN")}.`;
  const url = `https://astroprakash.com/service/${svc.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Astro Prakash Vedic",
      locale: "en_IN",
      url,
      images: [{ url: "/og-default.jpg" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-default.jpg"],
    },
  };
}

// ─── Service icon ─────────────────────────────────────────────────────────────

function ServiceIcon({ iconKey }: { iconKey: string }) {
  const cls = "h-9 w-9";
  switch (iconKey) {
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={cls}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2 L12 12 L17 7" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" strokeWidth="0" />
        </svg>
      );
    case "hearts":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls}>
          <path d="M7 8c0-2 1.5-3.5 3-3.5S13 6 13 8c0 3-4 7-4 7S5 11 5 8c0-2 1-3 2-3" />
          <path d="M14 8.5c0-1.5 1-2.5 2.5-2.5S19 7 19 8.5C19 11 15.5 14.5 15.5 14.5S12 11 12 8.5" opacity="0.7" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      );
    case "gem":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls}>
          <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
          <line x1="2" y1="8.5" x2="22" y2="8.5" />
          <line x1="12" y1="2" x2="12" y2="22" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M3 9.5L12 3l9 6.5V21H3V9.5z" />
          <rect x="9" y="14" width="6" height="7" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    default:
      return null;
  }
}

// ─── Testimonial lookup ───────────────────────────────────────────────────────

const QUOTES: Record<string, { text: string; author: string }> = {
  "janam-kundli": {
    text:   "He read my dasha to the month. The career shift he predicted for 2024 happened almost on cue.",
    author: "Rohan M., Pune",
  },
  "kundli-milan": {
    text:   "Our kundli milan session was honest, not sugar-coated. The remedies brought real calm to the family.",
    author: "Sneha & Arjun, Delhi",
  },
  gemstone: {
    text:   "The yellow sapphire he recommended came certified, and I felt the difference within weeks.",
    author: "Lakshmi V., Chennai",
  },
};

const DEFAULT_QUOTE = {
  text:   "Acharya Prakash Vedic reads with clarity and without alarmism. He gave us time for every question and sent a clear written summary the same evening.",
  author: "Priya K., Bengaluru",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();

  const quote = QUOTES[slug] ?? DEFAULT_QUOTE;

  return (
    <main>
      <ServiceDetailSchema svc={svc} />
      <ServiceBreadcrumbSchema svc={svc} />
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 pt-8 pb-2">
        <Breadcrumb
          items={[
            { label: "Home",          href: "/" },
            { label: "Consultations", href: "/consultations" },
            { label: svc.name },
          ]}
        />
      </div>

      {/* ── Service header ─────────────────────────────────────────────────── */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div
            className="grid gap-12 items-start grid-cols-1 lg:grid-cols-2"
          >
            {/* Left: content */}
            <div>
              {/* Icon + tag */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="flex h-[60px] w-[60px] items-center justify-center rounded-[10px] text-amber"
                  style={{ background: "linear-gradient(135deg, #fdf2e1 0%, #fbe8c9 100%)" }}
                >
                  <ServiceIcon iconKey={svc.iconKey} />
                </div>
                {svc.tag && (
                  <span
                    className="rounded-pill px-4 py-1 font-display text-[11px] uppercase tracking-[0.14em]"
                    style={{ backgroundColor: "#3a1306", color: "#ffc881" }}
                  >
                    {svc.tag}
                  </span>
                )}
              </div>

              {/* Name */}
              <h1
                className="font-display font-semibold text-ink mb-4 leading-tight"
                style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
              >
                {svc.name}
              </h1>

              {/* Price + Duration */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span
                  className="font-display font-bold text-ink"
                  style={{ fontSize: "26px" }}
                >
                  {inr(svc.price)}
                </span>
                <span
                  className="rounded-pill border border-line px-4 py-1 font-display text-[12px] uppercase tracking-[0.12em] text-muted"
                >
                  {svc.duration}
                </span>
              </div>

              {/* Description */}
              <p
                className="font-body text-muted mb-8"
                style={{ fontSize: "18px", lineHeight: 1.7, maxWidth: "560px" }}
              >
                {svc.long ?? svc.short}
              </p>

              {/* What's included */}
              <div>
                <p
                  className="font-display text-[11px] uppercase tracking-[0.18em] mb-4"
                  style={{ color: "#b4690e" }}
                >
                  What&apos;s included
                </p>
                <ul className="space-y-3">
                  {svc.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background:
                            "linear-gradient(160deg, #ffc881 6%, #b4690e 95%)",
                        }}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 10 10" width="8" height="8" fill="none">
                          <path
                            d="M2 5l2 2 4-4"
                            stroke="#fff7ec"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span
                        className="font-body text-ink2"
                        style={{ fontSize: "17px", lineHeight: 1.55 }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: image + quote */}
            <div className="flex flex-col gap-6">
              {/* Placeholder image */}
              <div
                style={{
                  aspectRatio: "4 / 3",
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #f6dcb6 11px, #fbe8c9 22px)",
                  border: "1px solid #e0c39a",
                  borderRadius: "10px",
                }}
                role="img"
                aria-label={`${svc.name} consultation`}
              />

              {/* Testimonial quote */}
              <blockquote
                className="rounded-card border border-line bg-card"
                style={{ padding: "28px 28px" }}
              >
                <p
                  className="font-body italic text-ink2 mb-4"
                  style={{ fontSize: "17px", lineHeight: 1.65 }}
                >
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer>
                  <cite
                    className="not-italic font-display text-[12px] uppercase tracking-[0.1em]"
                    style={{ color: "#b4690e" }}
                  >
                    {quote.author}
                  </cite>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── Booking flow ───────────────────────────────────────────────────── */}
      <section
        className="py-12 lg:py-20"
        style={{ backgroundColor: "#fdf2e1", borderTop: "1px solid #ecd9bf" }}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="mb-10 text-center">
            <p className="eyebrow mb-3">Book a session</p>
            <h2
              className="font-display font-semibold text-ink"
              style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}
            >
              Reserve your reading
            </h2>
          </div>

          <BookingFlow svc={svc} />
        </div>
      </section>

      {/* ── Related services ──────────────────────────────────────────────── */}
      {RELATED[slug] && (() => {
        const related = RELATED[slug].map(s => SERVICES.find(x => x.slug === s)).filter(Boolean);
        return related.length > 0 ? (
          <section className="py-10 lg:py-14">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
              <p
                className="font-display text-[11px] uppercase tracking-[0.18em] mb-6 text-center"
                style={{ color: "#b4690e" }}
              >
                Related services
              </p>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 max-w-[680px] mx-auto">
                {related.map(r => (
                  <Link
                    key={r!.slug}
                    href={`/service/${r!.slug}`}
                    className="flex items-start gap-4 rounded-card border border-line bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-sm"
                    style={{ padding: "18px 20px" }}
                  >
                    <div>
                      <p className="font-display font-semibold text-ink mb-1" style={{ fontSize: "15px" }}>
                        {r!.name}
                      </p>
                      <p className="font-body text-muted" style={{ fontSize: "14px", lineHeight: 1.5 }}>
                        {r!.short}
                      </p>
                      <p className="font-display mt-2" style={{ fontSize: "12px", color: "#b4690e" }}>
                        {inr(r!.price)} · {r!.duration}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null;
      })()}

      {/* ── CTA to all consultations ───────────────────────────────────────── */}
      <div className="py-8 text-center">
        <Link
          href="/consultations"
          className="font-display text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber"
        >
          ← View all Vedic astrology consultations
        </Link>
      </div>
    </main>
  );
}
