// Deterministic star field — same seed every render, no hydration mismatch
function fract(n: number) {
  return n - Math.floor(n);
}
const STARS = Array.from({ length: 55 }, (_, i) => ({
  x:     fract(Math.sin(i * 127.1)  * 43758.5453) * 100,
  y:     fract(Math.sin(i * 311.7)  * 43758.5453) * 100,
  size:  0.5 + fract(Math.sin(i * 74.3)  * 43758.5453) * 2,
  delay: fract(Math.sin(i * 53.1)  * 43758.5453) * 4,
}));

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlightWord?: string;
  subtitle?: string;
  showMandala?: boolean;
}

function renderTitle(title: string, highlight?: string) {
  if (!highlight) return <>{title}</>;
  const idx = title.indexOf(highlight);
  if (idx === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, idx)}
      <em className="font-body italic gold-text not-italic" style={{ fontStyle: "italic" }}>
        {highlight}
      </em>
      {title.slice(idx + highlight.length)}
    </>
  );
}

export function PageBanner({
  eyebrow,
  title,
  highlightWord,
  subtitle,
  showMandala = true,
}: PageBannerProps) {
  return (
    <div
      className="relative mx-2.5 sm:mx-3.5 lg:mx-5 overflow-hidden rounded-hero py-11 lg:py-16"
      style={{
        background: "radial-gradient(ellipse 80% 120% at 50% 0%, #6b3a1e, #3a1306)",
      }}
    >
      {/* Starfield */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#ffc881] pointer-events-none"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animation: `twinkle 4s ${s.delay.toFixed(2)}s ease-in-out infinite`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Mandala */}
      {showMandala && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-end pr-[8%]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 300 300"
            width="320"
            height="320"
            style={{
              opacity: 0.12,
              animation: "mandala-spin 120s linear infinite",
              transformBox: "fill-box" as never,
              transformOrigin: "center",
            }}
          >
            {/* Concentric circles */}
            <circle cx="150" cy="150" r="140" fill="none" stroke="#ffc881" strokeWidth="0.8" />
            <circle cx="150" cy="150" r="100" fill="none" stroke="#ffc881" strokeWidth="0.8" />
            <circle cx="150" cy="150" r="60"  fill="none" stroke="#ffc881" strokeWidth="0.8" />
            <circle cx="150" cy="150" r="22"  fill="none" stroke="#c89247" strokeWidth="0.8" />
            {/* Petal ellipses */}
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                cx="150"
                cy="150"
                rx="18"
                ry="58"
                fill="none"
                stroke="#c89247"
                strokeWidth="0.7"
                transform={`rotate(${i * 45} 150 150)`}
              />
            ))}
            {/* Spoke lines */}
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * 45 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={150 + 60  * Math.cos(a)}
                  y1={150 + 60  * Math.sin(a)}
                  x2={150 + 140 * Math.cos(a)}
                  y2={150 + 140 * Math.sin(a)}
                  stroke="#c89247"
                  strokeWidth="0.5"
                />
              );
            })}
          </svg>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[860px] px-6 text-center">
        <p
          className="eyebrow mb-4"
          style={{ color: "#ffc881" }}
        >
          {eyebrow}
        </p>
        <h1
          className="font-display font-semibold text-cream leading-tight text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
        >
          {renderTitle(title, highlightWord)}
        </h1>
        {subtitle && (
          <p
            className="mx-auto mt-5 max-w-[640px] font-body text-lg lg:text-xl"
            style={{ color: "#ecd0b0", lineHeight: 1.6 }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
