"use client";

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

export default function TestimonialsSection() {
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
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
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
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#b4690e" strokeWidth="1.5" aria-hidden="true">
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
