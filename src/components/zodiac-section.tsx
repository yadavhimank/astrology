"use client";

import { ZODIAC } from "@/lib/data";

export default function ZodiacSection() {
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
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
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
