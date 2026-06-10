import Link from "next/link";
import type { Service } from "@/lib/types";
import { inr } from "@/lib/helpers";

function ServiceIcon({ iconKey }: { iconKey: string }) {
  const cls = "h-7 w-7";
  switch (iconKey) {
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={cls}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2 L12 12 L17 7" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" strokeWidth="0" />
        </svg>
      );
    case "hearts":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls}>
          <path d="M7 8c0-2 1.5-3.5 3-3.5S13 6 13 8c0 3-4 7-4 7S5 11 5 8c0-2 1-3 2-3" />
          <path d="M14 8.5c0-1.5 1-2.5 2.5-2.5S19 7 19 8.5C19 11 15.5 14.5 15.5 14.5S12 11 12 8.5" opacity="0.7" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <line x1="12" y1="12" x2="12" y2="12" strokeWidth="2" />
        </svg>
      );
    case "gem":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls}>
          <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
          <line x1="2" y1="8.5" x2="22" y2="8.5" />
          <line x1="12" y1="2" x2="12" y2="22" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M3 9.5L12 3l9 6.5V21H3V9.5z" />
          <rect x="9" y="14" width="6" height="7" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    default:
      return null;
  }
}

export function ServiceCard({ svc }: { svc: Service }) {
  return (
    <div
      className="group relative overflow-hidden rounded-card border border-line bg-card transition-all duration-200 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-md p-5 lg:p-8"
      style={{ boxShadow: "0 -4px 20px rgba(74,26,8,0.08)" }}
    >
      {/* Gold top bar on hover */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)" }}
        aria-hidden="true"
      />

      {/* Tag badge */}
      {svc.tag && (
        <span
          className="absolute right-4 top-4 rounded-pill px-3 py-0.5 font-display text-[10px] uppercase tracking-[0.12em]"
          style={{ backgroundColor: "#3a1306", color: "#ffc881" }}
        >
          {svc.tag}
        </span>
      )}

      {/* Icon */}
      <div
        className="mb-5 flex h-[54px] w-[54px] items-center justify-center rounded-[10px] text-amber"
        style={{ background: "linear-gradient(135deg, #fdf2e1 0%, #fbe8c9 100%)" }}
      >
        <ServiceIcon iconKey={svc.iconKey} />
      </div>

      {/* Name */}
      <h3
        className="font-display font-semibold text-ink mb-2"
        style={{ fontSize: "18px", letterSpacing: "0.02em" }}
      >
        {svc.name}
      </h3>

      {/* Short description */}
      <p className="font-body text-muted mb-6" style={{ fontSize: "17px", lineHeight: 1.55 }}>
        {svc.short}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
        <div>
          <span className="font-display font-semibold text-ink" style={{ fontSize: "18px" }}>
            {inr(svc.price)}
          </span>
          <span className="font-body text-muted ml-2" style={{ fontSize: "14px" }}>
            · {svc.duration}
          </span>
        </div>
        <Link
          href={`/service/${svc.slug}`}
          className="font-display text-[12px] uppercase tracking-[0.12em] text-amber transition-colors hover:text-ink"
        >
          Book →
        </Link>
      </div>
    </div>
  );
}
