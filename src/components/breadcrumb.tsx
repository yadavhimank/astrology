import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && (
            <span
              className="font-display text-[12px]"
              style={{ color: "#e0c39a" }}
              aria-hidden="true"
            >
              /
            </span>
          )}
          {item.href && i < items.length - 1 ? (
            <Link
              href={item.href}
              className="font-display text-[12px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-amber"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-display text-[12px] uppercase tracking-[0.1em] text-amber">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
