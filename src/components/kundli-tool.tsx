"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CITIES } from "@/lib/data";
import { computeChart, RASHI, NAK } from "@/lib/kundli-engine";
import type { ChartResult } from "@/lib/kundli-engine";
import { KundliChart } from "./kundli-chart";

const DEFAULT_CITY_LABEL = "Varanasi IN";
const DEFAULT_DATE = "1996-08-15";
const DEFAULT_TIME = "07:30";

function defaultCity() {
  return CITIES.find((c) => c.label === DEFAULT_CITY_LABEL) ?? CITIES[9];
}

interface KundliToolProps {
  onChart?: (chart: ChartResult) => void;
}

export function KundliTool({ onChart }: KundliToolProps = {}) {
  const [name, setName]   = useState("Your Name");
  const [date, setDate]   = useState(DEFAULT_DATE);
  const [time, setTime]   = useState(DEFAULT_TIME);
  const [cityIdx, setCityIdx] = useState(
    CITIES.findIndex((c) => c.label === DEFAULT_CITY_LABEL)
  );
  const [chart, setChart] = useState<ChartResult | null>(null);

  function castChart(n: string, d: string, t: string, ci: number) {
    const city = CITIES[ci] ?? defaultCity();
    const result = computeChart({
      name: n || "Native",
      date: d,
      time: t,
      lat:  city.lat,
      lonE: city.lon,
      tz:   city.tz,
    });
    setChart(result);
    onChart?.(result);
  }

  // Auto-generate on mount
  useEffect(() => {
    castChart(name, date, time, cityIdx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    castChart(name, date, time, cityIdx);
  }

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 rounded-card overflow-hidden border border-[#ecd9bf]"
      style={{ boxShadow: "0 18px 40px rgba(90,46,28,0.14)" }}
    >
      {/* Left: form */}
      <div
        className="px-6 py-8 lg:px-8 border-b lg:border-b-0 lg:border-r border-[#ecd9bf]"
        style={{ backgroundColor: "#fffaf2" }}
      >
        <p className="eyebrow mb-2">Birth Details</p>
        <h2
          className="font-display font-semibold text-ink mb-6"
          style={{ fontSize: "22px" }}
        >
          Cast Your Kundli
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Name */}
          <div>
            <label
              htmlFor="kn-name"
              className="font-display text-[11px] uppercase tracking-[0.14em] text-muted block mb-1.5"
            >
              Full Name
            </label>
            <input
              id="kn-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-input border border-line bg-cream px-3 py-2.5 font-body text-[16px] text-ink"
            />
          </div>

          {/* Date */}
          <div>
            <label
              htmlFor="kn-date"
              className="font-display text-[11px] uppercase tracking-[0.14em] text-muted block mb-1.5"
            >
              Date of Birth
            </label>
            <input
              id="kn-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-input border border-line bg-cream px-3 py-2.5 font-body text-[16px] text-ink"
            />
          </div>

          {/* Time */}
          <div>
            <label
              htmlFor="kn-time"
              className="font-display text-[11px] uppercase tracking-[0.14em] text-muted block mb-1.5"
            >
              Time of Birth
            </label>
            <input
              id="kn-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-input border border-line bg-cream px-3 py-2.5 font-body text-[16px] text-ink"
            />
          </div>

          {/* City */}
          <div>
            <label
              htmlFor="kn-city"
              className="font-display text-[11px] uppercase tracking-[0.14em] text-muted block mb-1.5"
            >
              Place of Birth
            </label>
            <select
              id="kn-city"
              value={cityIdx}
              onChange={(e) => setCityIdx(Number(e.target.value))}
              className="w-full rounded-input border border-line bg-cream px-3 py-2.5 font-body text-[16px] text-ink"
            >
              {CITIES.map((c, i) => (
                <option key={c.label} value={i}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-solid mt-2">
            Cast my chart ✦
          </button>
        </form>
      </div>

      {/* Right: output */}
      <div
        className="px-6 py-8 lg:px-8 flex flex-col"
        style={{
          background: "radial-gradient(ellipse 80% 80% at 50% 0%, #5a2e1c, #3a1306)",
          color: "#e4c4a0",
        }}
      >
        {chart ? (
          <>
            <p className="eyebrow mb-1" style={{ color: "#ffc881" }}>
              Sidereal Chart
            </p>
            <h3
              className="font-display font-semibold mb-1"
              style={{ fontSize: "20px", color: "#fff7ec" }}
            >
              {chart.name}
            </h3>

            {/* Summary pills */}
            <div className="flex flex-wrap gap-2 mb-6 mt-3">
              {(
                [
                  ["Lagna", chart.lagnaSign],
                  ["Moon",  chart.signOf["Moon"]],
                  ["Sun",   chart.signOf["Sun"]],
                ] as [string, number][]
              ).map(([label, sign]) => (
                <span
                  key={label}
                  style={{
                    background: "rgba(200,146,71,0.18)",
                    border: "1px solid rgba(200,146,71,0.4)",
                    borderRadius: "20px",
                    padding: "4px 12px",
                    fontFamily: "var(--font-display), serif",
                    fontSize: "11px",
                    letterSpacing: "0.08em",
                    color: "#ffc881",
                  }}
                >
                  {label}: {RASHI[sign]}
                </span>
              ))}
              <span
                style={{
                  background: "rgba(200,146,71,0.12)",
                  border: "1px solid rgba(200,146,71,0.3)",
                  borderRadius: "20px",
                  padding: "4px 12px",
                  fontFamily: "var(--font-display), serif",
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  color: "#cda077",
                }}
              >
                {NAK[chart.nakOf["Moon"]]} Nakshatra
              </span>
            </div>

            <KundliChart chart={chart} />

            <div className="mt-5 border-t pt-4" style={{ borderColor: "rgba(200,146,71,0.25)" }}>
              <Link
                href="/service/janam-kundli"
                className="font-display text-[12px] uppercase tracking-[0.14em] transition-colors hover:text-[#ffc881]"
                style={{ color: "#cda077" }}
              >
                Get this chart read by an expert →
              </Link>
            </div>
          </>
        ) : (
          <div
            className="flex h-full items-center justify-center"
            style={{ minHeight: "300px" }}
          >
            <p
              className="font-body italic text-center"
              style={{ color: "#a87d59", fontSize: "18px" }}
            >
              Enter your birth details to cast your chart.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
