"use client";

import { useState } from "react";
import { KundliChart } from "./kundli-chart";
import type { ChartResult } from "@/lib/kundli-engine";

export function ChartExplainerPanel({ chart }: { chart: ChartResult }) {
  const [tab, setTab] = useState<"chart" | "placements">("chart");

  return (
    <>
      {/* ── Desktop: full styled dark card ──────────────────────────── */}
      <div
        className="hidden lg:flex flex-col gap-0 rounded-[14px] overflow-hidden"
        style={{
          background: "radial-gradient(ellipse 90% 70% at 50% 0%, #5a2e1c, #3a1306)",
          border: "1.5px solid #4a2010",
          boxShadow: "0 24px 60px rgba(58,19,6,0.28)",
        }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <p
            className="font-display text-[11px] uppercase tracking-[0.22em]"
            style={{ color: "#ffc881" }}
          >
            Sidereal Chart
          </p>
          <span
            className="rounded-full px-3 py-0.5 font-display text-[10px] uppercase tracking-[0.1em]"
            style={{
              background: "rgba(200,146,71,0.15)",
              border: "1px solid rgba(200,146,71,0.35)",
              color: "#c89247",
            }}
          >
            North Indian · Lahiri
          </span>
        </div>

        {/* Chart SVG — centered */}
        <div className="px-6 pb-4">
          <KundliChart chart={chart} part="chart" />
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(180,105,14,0.25)" }} />

        {/* Planet legend */}
        <div className="px-6 py-5">
          <p
            className="font-display text-[10px] uppercase tracking-[0.2em] mb-4"
            style={{ color: "#7a5540" }}
          >
            Planet placements
          </p>
          <KundliChart chart={chart} part="legend" />
        </div>
      </div>

      {/* ── Mobile: tabbed interface ─────────────────────────────────── */}
      <div
        className="lg:hidden rounded-[14px] overflow-hidden"
        style={{
          background: "radial-gradient(ellipse 90% 70% at 50% 0%, #5a2e1c, #3a1306)",
          border: "1.5px solid #4a2010",
          boxShadow: "0 16px 40px rgba(58,19,6,0.22)",
        }}
      >
        {/* Tab bar */}
        <div
          className="flex"
          style={{ borderBottom: "1px solid rgba(180,105,14,0.25)" }}
        >
          {(["chart", "placements"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-3.5 font-display text-[12px] uppercase tracking-[0.14em] transition-colors"
              style={{
                color: tab === t ? "#ffc881" : "#7a5540",
                borderBottom: tab === t ? "2px solid #ffc881" : "2px solid transparent",
                background: "transparent",
              }}
            >
              {t === "chart" ? "Chart" : "Placements"}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="px-5 py-5">
          {tab === "chart" ? (
            <KundliChart chart={chart} part="chart" />
          ) : (
            <>
              <p
                className="font-display text-[10px] uppercase tracking-[0.2em] mb-4"
                style={{ color: "#7a5540" }}
              >
                Planet placements
              </p>
              <KundliChart chart={chart} part="legend" />
            </>
          )}
        </div>
      </div>
    </>
  );
}
