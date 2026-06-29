import Link from "next/link";

// ─── Helpful links ────────────────────────────────────────────────────────────

const LINKS = [
  { label: "Home",                        href: "/" },
  { label: "View Vedic astrology consultations", href: "/consultations" },
  { label: "Generate your free Janam Kundli",    href: "/kundli" },
  { label: "Shop certified gemstones & rudraksha", href: "/shop" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NotFound() {
  return (
    <main>
      {/* Banner */}
      <section
        className="relative mx-2.5 sm:mx-3.5 lg:mx-5 mt-6 overflow-hidden rounded-hero py-14 lg:py-24 text-center"
        style={{
          background: "radial-gradient(ellipse 80% 120% at 50% 0%, #6b3a1e, #3a1306)",
        }}
      >
        {/* Decorative mandala */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 400 400"
            width="400"
            height="400"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: 0.07,
            }}
          >
            <circle cx="200" cy="200" r="190" fill="none" stroke="#ffc881" strokeWidth="1.5" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="#c89247" strokeWidth="0.8" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="80"  fill="none" stroke="#ffc881" strokeWidth="1" />
            <circle cx="200" cy="200" r="20"  fill="#ffc881" fillOpacity="0.4" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[680px] px-6">
          <p
            className="font-display text-[11px] uppercase tracking-[0.22em] mb-5"
            style={{ color: "#ffc881" }}
          >
            404
          </p>
          <h1
            className="font-display font-semibold leading-tight mb-6"
            style={{ fontSize: "clamp(34px, 6vw, 64px)", color: "#fff7ec" }}
          >
            Page not found
          </h1>
          <p
            className="font-body italic mb-10"
            style={{ fontSize: "20px", color: "#cda077", lineHeight: 1.6 }}
          >
            The stars haven&apos;t aligned for this page.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-btn px-8 py-3 font-display text-[13px] uppercase tracking-[0.14em] transition-all duration-200"
            style={{
              background: "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
              color: "#3a1306",
            }}
          >
            Return home
          </Link>
        </div>
      </section>

      {/* Helpful links */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[600px] px-4 sm:px-6 lg:px-7 text-center">
          <p
            className="font-display text-[11px] uppercase tracking-[0.18em] mb-8"
            style={{ color: "#b4690e" }}
          >
            You might be looking for
          </p>
          <ul className="flex flex-col gap-4">
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-body transition-colors hover:text-amber"
                  style={{ fontSize: "18px", color: "#3a1306" }}
                >
                  {label} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
