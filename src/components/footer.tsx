import Link from "next/link";
import { Logo } from "./logo";

const CONSULT_LINKS = [
  { label: "All Consultations", href: "/consultations" },
  { label: "Kundli Reading",    href: "/service/janam-kundli" },
  { label: "Kundli Milan",      href: "/service/kundli-milan" },
  { label: "Gemstone",          href: "/service/gemstone" },
];

const EXPLORE_LINKS = [
  { label: "Free Kundli",        href: "/kundli" },
  { label: "Learn Vedic Chart",  href: "/learn" },
  { label: "Sacred Store",        href: "/shop" },
];

const COMPANY_LINKS = [
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
  { label: "Cart",     href: "/cart" },
  { label: "Shipping", href: "/shipping" },
];

function LinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p
        className="mb-5 font-display text-[13px] uppercase tracking-[0.14em]"
        style={{ color: "#ffc881" }}
      >
        {heading}
      </p>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              prefetch={false}
              className="block font-body text-[16px] transition-colors hover:text-[#ffc881]"
              style={{ color: "#cda077" }}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#3a1306", color: "#e4c4a0" }}>
      <div
        className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7"
        style={{ paddingTop: "62px", paddingBottom: "36px" }}
      >
        {/* 4-column grid */}
        <div
          className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]"
        >
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Logo className="h-10 w-10 shrink-0" />
              <div>
                <p
                  className="font-display font-bold leading-none tracking-[0.03em]"
                  style={{ fontSize: "18px", color: "#e4c4a0" }}
                >
                  ASTRO PRAKASH
                </p>
                <p
                  className="font-body tracking-widest mt-1"
                  style={{ fontSize: "11px", color: "#ffc881" }}
                >
                  Vedic Astrology
                </p>
              </div>
            </Link>
            <p
              className="font-display text-[11px] uppercase tracking-[0.2em] mt-5"
              style={{ color: "#a87d59" }}
            >
              Jyotish Vidya · Since the Vedas
            </p>
          </div>

          <LinkColumn heading="Consult" links={CONSULT_LINKS} />
          <LinkColumn heading="Explore" links={EXPLORE_LINKS} />
          <LinkColumn heading="Company" links={COMPANY_LINKS} />
        </div>

        {/* Copyright */}
        <div
          className="mt-12 pt-5 text-center font-body text-[14px]"
          style={{
            borderTop: "1px solid rgba(228,196,160,0.18)",
            color: "#a87d59",
          }}
        >
          © Astro Prakash Vedic · All rights reserved
        </div>
      </div>
    </footer>
  );
}
