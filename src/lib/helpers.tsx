export function inr(n: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function starsRow(n: number): string {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

export function GemSVG({ color }: { color: string }) {
  const id = `gg${color.replace("#", "")}`;
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="38%" cy="32%" r="60%">
          <stop offset="0%"   stopColor="#fff"  stopOpacity="0.65" />
          <stop offset="55%"  stopColor={color} stopOpacity="0.85" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      {/* Crown */}
      <polygon points="32,6 46,18 18,18"          fill={`url(#${id})`} stroke={color} strokeWidth="1" />
      {/* Pavilion */}
      <polygon points="18,18 46,18 38,52 26,52"   fill={`url(#${id})`} stroke={color} strokeWidth="1" />
      {/* Culet */}
      <polygon points="26,52 38,52 32,60"          fill={color}         stroke={color} strokeWidth="0.8" />
      {/* Table highlight */}
      <polygon points="32,12 42,20 22,20"          fill="#fff"          fillOpacity="0.2" />
      {/* Girdle */}
      <line x1="18" y1="18" x2="46" y2="18" stroke="#fff" strokeWidth="0.8" strokeOpacity="0.4" />
      {/* Pavilion facets */}
      <line x1="18" y1="18" x2="26" y2="52" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.25" />
      <line x1="46" y1="18" x2="38" y2="52" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.25" />
      <line x1="32" y1="6"  x2="32" y2="60" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.18" />
    </svg>
  );
}

export function RudSVG({ color }: { color: string }) {
  const id = `rg${color.replace("#", "")}`;
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="36%" cy="30%" r="62%">
          <stop offset="0%"   stopColor="#fff"  stopOpacity="0.5" />
          <stop offset="50%"  stopColor={color} stopOpacity="0.8" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      {/* Bead sphere */}
      <circle cx="32" cy="36" r="22" fill={`url(#${id})`} stroke={color} strokeWidth="1.4" />
      {/* Mukhi ridges */}
      <path d="M18,28 Q32,20 46,28" fill="none" stroke="#fff" strokeWidth="0.9" strokeOpacity="0.4" />
      <path d="M14,36 Q32,28 50,36" fill="none" stroke="#fff" strokeWidth="0.9" strokeOpacity="0.4" />
      <path d="M14,44 Q32,52 50,44" fill="none" stroke="#fff" strokeWidth="0.9" strokeOpacity="0.4" />
      <path d="M18,50 Q32,58 46,50" fill="none" stroke="#fff" strokeWidth="0.9" strokeOpacity="0.35" />
      {/* Top stem */}
      <rect x="29" y="10" width="6" height="6" rx="2" fill={color} />
      <circle cx="32" cy="10" r="2" fill="#fff" fillOpacity="0.5" />
    </svg>
  );
}
