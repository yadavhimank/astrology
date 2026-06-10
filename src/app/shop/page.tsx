import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumb } from "@/components/breadcrumb";
import { CombinedShopLayout } from "@/components/combined-shop-layout";

export const metadata: Metadata = {
  title: "Sacred Store — Divyadrishti",
  description:
    "Lab-certified, energised gemstones and genuine rudraksha. Each piece abhimantrit before dispatch and linked to the graha it strengthens.",
};

// ─── Assurance items ──────────────────────────────────────────────────────────

const ASSURANCE = [
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#c89247" strokeWidth="1.4" />
        <path d="M20 8 L20 20 L28 14" stroke="#c89247" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="20" cy="20" r="3" fill="#c89247" />
      </svg>
    ),
    title: "Lab-certified",
    desc:  "Government-approved gemological certificate with every gemstone",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <path d="M20 6 C20 6 10 12 10 22 C10 29 14 34 20 36 C26 34 30 29 30 22 C30 12 20 6 20 6Z"
          stroke="#c89247" strokeWidth="1.4" fill="none" />
        <path d="M15 21 L18 24 L25 17" stroke="#c89247" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Abhimantrit",
    desc:  "Energised with beej mantra and puja before every dispatch",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <rect x="4" y="10" width="32" height="22" rx="3" stroke="#c89247" strokeWidth="1.4" />
        <path d="M12 21 L17 26 L28 15" stroke="#c89247" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 10 L8 6 M32 10 L32 6" stroke="#c89247" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: "X-ray verified",
    desc:  "Genuine mukhi count confirmed for every rudraksha bead",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <circle cx="20" cy="16" r="8" stroke="#c89247" strokeWidth="1.4" />
        <path d="M13 28 Q20 22 27 28" stroke="#c89247" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <path d="M10 34 L30 34" stroke="#c89247" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="20" cy="16" r="2.5" fill="#c89247" />
      </svg>
    ),
    title: "Wearing guide included",
    desc:  "Care instructions and correct wearing ritual sent with every order",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ShopPage() {
  return (
    <main>
      {/* 1. Banner */}
      <PageBanner
        eyebrow="The Store"
        title="Gemstones & Rudraksha"
        highlightWord="Rudraksha"
        subtitle="Lab-certified, abhimantrit before dispatch. Every piece linked to the graha it strengthens — never buy blind."
      />

      {/* 2. Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 pt-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop" },
          ]}
        />
      </div>

      {/* 3. Combined shop layout */}
      <CombinedShopLayout />

      {/* 4. Assurance strip */}
      <section
        className="py-12 lg:py-20"
        style={{ backgroundColor: "#fdf2e1", borderTop: "1px solid #ecd9bf" }}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {ASSURANCE.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-[14px] border border-[#e8ddd0] bg-white"
                style={{ padding: "24px 20px" }}
              >
                <div className="shrink-0 mt-0.5">{icon}</div>
                <div>
                  <p className="font-display font-semibold text-ink mb-1" style={{ fontSize: "16px" }}>
                    {title}
                  </p>
                  <p className="font-body text-muted" style={{ fontSize: "14px", lineHeight: 1.5 }}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
