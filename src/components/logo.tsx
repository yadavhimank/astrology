interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="Astro Prakash Vedic">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#c89247" strokeWidth="1.6" />
      <g stroke="#c89247" strokeWidth="1.3">
        <line x1="32" y1="2"  x2="32" y2="10" />
        <line x1="32" y1="54" x2="32" y2="62" />
        <line x1="2"  y1="32" x2="10" y2="32" />
        <line x1="54" y1="32" x2="62" y2="32" />
        <line x1="11" y1="11" x2="17" y2="17" />
        <line x1="47" y1="47" x2="53" y2="53" />
        <line x1="53" y1="11" x2="47" y2="17" />
        <line x1="17" y1="47" x2="11" y2="53" />
      </g>
      <path
        d="M14 32 Q32 18 50 32 Q32 46 14 32 Z"
        fill="none"
        stroke="#b4690e"
        strokeWidth="1.6"
      />
      <circle cx="32" cy="32" r="6.5" fill="#b4690e" stroke="#ffc881" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="2.2" fill="#fff7ec" />
    </svg>
  );
}
