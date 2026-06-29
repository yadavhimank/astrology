import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumb } from "@/components/breadcrumb";
import { KundliSection } from "@/components/kundli-section";
import { KundliAppSchema, BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Free Janam Kundli Online — Sidereal Birth Chart Generator | Astro Prakash Vedic",
  description:
    "Generate your free Janam Kundli instantly. Sidereal Lagna chart in North Indian style with all 9 graha placements, nakshatras, and house positions. Lahiri ayanamsa.",
  alternates: { canonical: "https://astroprakash.com/kundli" },
  openGraph: {
    title: "Free Janam Kundli Online — Sidereal Birth Chart Generator | Astro Prakash Vedic",
    description:
      "Generate your free Janam Kundli instantly. Sidereal Lagna chart in North Indian style with all 9 graha placements, nakshatras, and house positions. Lahiri ayanamsa.",
    type: "website",
    siteName: "Astro Prakash Vedic",
    locale: "en_IN",
    url: "https://astroprakash.com/kundli",
    images: [{ url: "/og-default.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Janam Kundli Online — Sidereal Birth Chart Generator | Astro Prakash Vedic",
    description:
      "Generate your free Janam Kundli instantly. Sidereal Lagna chart in North Indian style with all 9 graha placements, nakshatras, and house positions. Lahiri ayanamsa.",
    images: ["/og-default.jpg"],
  },
};

export default function KundliPage() {
  return (
    <main>
      <KundliAppSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home",       url: "https://astroprakash.com" },
          { name: "Free Kundli", url: "https://astroprakash.com/kundli" },
        ]}
      />
      {/* 1. Banner */}
      <PageBanner
        eyebrow="Free Tool"
        title="Your Janam Kundli, cast instantly"
        highlightWord="Janam Kundli,"
        subtitle="Enter your birth details and we draw your sidereal Lagna chart in the North Indian style — Lagna, Moon, Sun and all nine grahas."
      />

      {/* 2. Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 pt-6">
        <Breadcrumb
          items={[
            { label: "Home",       href: "/" },
            { label: "Free Kundli" },
          ]}
        />
      </div>

      {/* 3. KundliTool + 4. Placements grid (client, state shared) */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <KundliSection />
        </div>
      </section>

      {/* 5. Explainer — sidereal vs Western */}
      <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div
            className="grid gap-14 items-center grid-cols-1 lg:grid-cols-2"
          >
            {/* Text */}
            <div>
              <p className="eyebrow mb-3">Sidereal vs. Western</p>
              <h2
                className="font-display font-semibold text-ink mb-7"
                style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
              >
                Why your Vedic sign may surprise you
              </h2>

              <p
                className="font-body text-muted mb-5"
                style={{ fontSize: "18px", lineHeight: 1.75 }}
              >
                Western astrology uses the tropical zodiac, fixed to the seasons: Aries always begins
                on the spring equinox regardless of where the constellations actually lie in the sky.
                The sidereal zodiac used in Jyotish tracks the real positions of those star groups.
                Because Earth&apos;s axis slowly wobbles — a cycle called the precession of the
                equinoxes — the two zodiacs have drifted apart by roughly 23–24 degrees over two
                millennia, and the gap widens by about one degree every 72 years.
              </p>

              <p
                className="font-body text-muted"
                style={{ fontSize: "18px", lineHeight: 1.75 }}
              >
                The correction applied to shift from tropical to sidereal is called the ayanamsa. The
                Lahiri ayanamsa — officially adopted by the Indian government in 1955 and used in this
                tool — is the standard correction used by most Vedic astrologers today. If your Western
                Sun sign is Aries, your Vedic Sun may fall in Meena (Pisces) or Mesha (Aries) depending
                on your exact birth date. The shift can unsettle expectations, but it opens a more
                precise map of your karma and your dharma.
              </p>

              <div className="mt-8">
                <Link
                  href="/learn"
                  className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
                >
                  Learn more about the Vedic chart →
                </Link>
              </div>
            </div>

            {/* 6. Nakshatra wheel placeholder */}
            <div className="flex justify-center">
              <div
                style={{
                  position: "relative",
                  width: "340px",
                  height: "340px",
                  flexShrink: 0,
                }}
              >
                {/* Outer circle — hatched */}
                <div
                  style={{
                    width: "340px",
                    height: "340px",
                    borderRadius: "50%",
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #f6dcb6 11px, #fbe8c9 22px)",
                    border: "1px solid #e0c39a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  role="img"
                  aria-label="Nakshatra wheel — diagram placeholder"
                >
                  {/* Inner white circle with label */}
                  <div
                    style={{
                      width: "180px",
                      height: "180px",
                      borderRadius: "50%",
                      backgroundColor: "#fffaf2",
                      border: "1px solid #e0c39a",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                    }}
                  >
                    <svg viewBox="0 0 48 48" width="36" height="36">
                      <circle cx="24" cy="24" r="22" fill="none" stroke="#c89247" strokeWidth="1.2" />
                      <circle cx="24" cy="24" r="14" fill="none" stroke="#c89247" strokeWidth="0.8" />
                      <circle cx="24" cy="24" r="6"  fill="none" stroke="#b4690e" strokeWidth="1" />
                      <circle cx="24" cy="24" r="2"  fill="#b4690e" />
                      {Array.from({ length: 27 }, (_, i) => {
                        const a = ((i * 360) / 27 - 90) * (Math.PI / 180);
                        return (
                          <line
                            key={i}
                            x1={24 + 14 * Math.cos(a)}
                            y1={24 + 14 * Math.sin(a)}
                            x2={24 + 22 * Math.cos(a)}
                            y2={24 + 22 * Math.sin(a)}
                            stroke="#c89247"
                            strokeWidth="0.6"
                          />
                        );
                      })}
                    </svg>
                    <p
                      className="font-display text-[10px] uppercase tracking-[0.18em] text-center"
                      style={{ color: "#b4690e" }}
                    >
                      27 Nakshatras
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
