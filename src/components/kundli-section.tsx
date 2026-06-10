"use client";

import { useState } from "react";
import { KundliTool } from "./kundli-tool";
import { RASHI, NAK } from "@/lib/kundli-engine";
import type { ChartResult } from "@/lib/kundli-engine";
import { ZODIAC } from "@/lib/data";

// Planet display order for the placements grid
const PLANET_ORDER = [
  "Lagna", "Sun", "Moon", "Mars",
  "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu",
];

function PlacementsGrid({ chart }: { chart: ChartResult }) {
  return (
    <section className="py-16">
      <div className="text-center mb-10">
        <p className="eyebrow mb-3">Your placements</p>
        <h2
          className="font-display font-semibold text-ink"
          style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
        >
          Where the grahas fell
        </h2>
      </div>

      <div
        className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PLANET_ORDER.map((planet) => {
          const signIdx = chart.signOf[planet];
          const nakIdx  = chart.nakOf[planet];
          const lon     = chart.sid[planet];
          if (signIdx === undefined) return null;

          const degInSign = (lon % 30).toFixed(1);
          const glyph     = ZODIAC[signIdx]?.glyph ?? "";
          const rashi     = RASHI[signIdx] ?? "—";
          const nak       = NAK[nakIdx]    ?? "—";
          const isLagna   = planet === "Lagna";

          return (
            <div
              key={planet}
              className="rounded-card border border-line bg-card transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-sm"
              style={{ padding: "22px 20px" }}
            >
              {/* Planet name */}
              <p
                className="font-display text-[10px] uppercase tracking-[0.2em] mb-2"
                style={{ color: isLagna ? "#b4690e" : "#8b5e3c" }}
              >
                {planet}
              </p>

              {/* Glyph + rashi row */}
              <div className="flex items-baseline gap-2 mb-1">
                <span
                  className="font-body"
                  style={{ fontSize: "28px", color: "#b4690e", lineHeight: 1 }}
                >
                  {glyph}
                </span>
                <span
                  className="font-display font-semibold text-ink"
                  style={{ fontSize: "18px" }}
                >
                  {rashi}
                </span>
              </div>

              {/* Degree */}
              <p
                className="font-body"
                style={{ fontSize: "14px", color: "#a87d59", marginBottom: "4px" }}
              >
                {degInSign}° in sign · {lon.toFixed(2)}° total
              </p>

              {/* Nakshatra */}
              <p
                className="font-display text-[11px] uppercase tracking-[0.1em]"
                style={{ color: "#b4690e" }}
              >
                {nak}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function KundliSection() {
  const [chart, setChart] = useState<ChartResult | null>(null);

  return (
    <div>
      <KundliTool onChart={setChart} />
      {chart && <PlacementsGrid chart={chart} />}
    </div>
  );
}
