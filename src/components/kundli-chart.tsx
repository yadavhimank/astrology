import { RASHI, NAK, ABBR, HCENTER } from "@/lib/kundli-engine";
import type { ChartResult } from "@/lib/kundli-engine";

interface KundliChartProps {
  chart: ChartResult;
  part?: "chart" | "legend" | "both";
}

function GridLines() {
  return (
    <g stroke="#c89247" strokeWidth="0.8" opacity="0.7">
      <rect x="2" y="2" width="316" height="316" fill="none" stroke="#b4690e" strokeWidth="1.2" />
      <polygon points="160,40 280,160 160,280 40,160" fill="none" stroke="#c89247" strokeWidth="0.9" />
      <line x1="2"   y1="2"   x2="40"  y2="160" />
      <line x1="2"   y1="2"   x2="160" y2="40"  />
      <line x1="318" y1="2"   x2="280" y2="160" />
      <line x1="318" y1="2"   x2="160" y2="40"  />
      <line x1="318" y1="318" x2="280" y2="160" />
      <line x1="318" y1="318" x2="160" y2="280" />
      <line x1="2"   y1="318" x2="40"  y2="160" />
      <line x1="2"   y1="318" x2="160" y2="280" />
      <line x1="40" y1="160" x2="280" y2="160" />
    </g>
  );
}

function HouseLabel({ house, x, y }: { house: number; x: number; y: number }) {
  return (
    <text x={x} y={y - 10} textAnchor="middle" fontSize="8" fill="#a87d59" fontFamily="serif">
      {house}
    </text>
  );
}

const HOUSE_LABEL_POS: Record<number, { x: number; y: number }> = {
  1:  { x: 160, y: 122 },
  2:  { x: 238, y:  78 },
  3:  { x: 288, y:  32 },
  4:  { x: 160, y:  32 },
  5:  { x:  32, y:  32 },
  6:  { x:  82, y:  78 },
  7:  { x: 160, y: 218 },
  8:  { x:  82, y: 242 },
  9:  { x:  32, y: 292 },
  10: { x: 160, y: 292 },
  11: { x: 288, y: 292 },
  12: { x: 238, y: 242 },
};

export function KundliChart({ chart, part = "both" }: KundliChartProps) {
  return (
    <div className="w-full flex flex-col gap-4">
      {/* Chart SVG — centered, fully responsive */}
      {(part === "both" || part === "chart") && <div className="flex justify-center w-full">
        <svg
          viewBox="0 0 320 320"
          aria-label={`Kundli chart for ${chart.name}`}
          className="w-full max-w-[320px] h-auto"
          style={{ display: "block" }}
        >
          <defs>
            <radialGradient id="kcbg" cx="50%" cy="50%" r="70%">
              <stop offset="0%"   stopColor="#5a2e1c" />
              <stop offset="100%" stopColor="#3a1306" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="320" height="320" fill="url(#kcbg)" />

          <GridLines />

          {(Object.entries(HOUSE_LABEL_POS) as [string, { x: number; y: number }][]).map(
            ([h, pos]) => (
              <HouseLabel key={h} house={Number(h)} x={pos.x} y={pos.y} />
            )
          )}

          {Array.from({ length: 12 }, (_, i) => {
            const houseNum = i + 1;
            const rashiIdx = ((chart.lagnaSign + i) % 12 + 12) % 12;
            const pos = HCENTER[houseNum];
            return (
              <text
                key={houseNum}
                x={pos.x}
                y={pos.y + 4}
                textAnchor="middle"
                fontSize="7"
                fill="#e0c39a"
                fontFamily="serif"
                opacity="0.6"
              >
                {RASHI[rashiIdx].slice(0, 3)}
              </text>
            );
          })}

          {(Object.entries(chart.houses) as [string, string[]][]).map(([h, planets]) => {
            const houseNum = Number(h);
            const pos = HCENTER[houseNum];
            return planets.map((planet, pi) => {
              const abbr = ABBR[planet] ?? planet.slice(0, 2);
              const yOffset = pi * 13 - ((planets.length - 1) * 13) / 2;
              const isLagna = planet === "Lagna";
              return (
                <text
                  key={`${h}-${planet}`}
                  x={pos.x}
                  y={pos.y + 18 + yOffset}
                  textAnchor="middle"
                  fontSize={isLagna ? "11" : "10"}
                  fontWeight={isLagna ? "700" : "500"}
                  fill={isLagna ? "#ffc881" : "#e4c4a0"}
                  fontFamily="serif"
                >
                  {abbr}
                </text>
              );
            });
          })}
        </svg>
      </div>}

      {/* Planet placement legend */}
      {(part === "both" || part === "legend") && <div
        className="w-full grid gap-y-3 gap-x-2"
        style={{ gridTemplateColumns: "repeat(5, 1fr)" }}
      >
        {Object.entries(ABBR).map(([planet, abbr]) => {
          const sign = chart.signOf[planet];
          const nak  = chart.nakOf[planet];
          const lon  = chart.sid[planet];
          if (sign === undefined) return null;
          return (
            <div key={planet} className="text-center">
              <div
                style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "11px",
                  fontWeight: 700,
                  color: planet === "Lagna" ? "#ffc881" : "#e4c4a0",
                  letterSpacing: "0.05em",
                }}
              >
                {abbr}
              </div>
              <div style={{ fontFamily: "var(--font-body), serif", fontSize: "10px", color: "#a87d59", lineHeight: 1.3 }}>
                {RASHI[sign]}
              </div>
              <div style={{ fontFamily: "var(--font-body), serif", fontSize: "9px", color: "#7a5540" }}>
                {lon !== undefined ? `${lon.toFixed(1)}°` : ""}
              </div>
              <div style={{ fontFamily: "var(--font-body), serif", fontSize: "9px", color: "#6a4532", lineHeight: 1.2 }}>
                {NAK[nak]}
              </div>
            </div>
          );
        })}
      </div>}
    </div>
  );
}
