"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { useCart } from "@/lib/cart-context";

const NAV_LINKS = [
  { label: "Consult",      href: "/consultations" },
  { label: "Free Kundli",  href: "/kundli" },
  { label: "Learn",        href: "/learn" },
  { label: "Shop",          href: "/shop" },
];

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9"  cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { cartCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const count = cartCount();

  return (
    <>
      {/* ── Pill header bar ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 px-3 sm:px-5 pt-3 pb-0">
        <div
          className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full border border-[#e8ddd0] bg-white/96 backdrop-blur-md px-4 sm:px-6 py-2.5"
          style={{ boxShadow: "0 2px 20px rgba(74,26,8,0.08)" }}
        >
          {/* Brand */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Logo className="h-[38px] w-[38px]" />
            <div>
              <p className="font-display font-bold leading-none tracking-[0.03em] text-ink text-lg lg:text-xl">
                ASTRO PRAKASH
              </p>
              <p
                className="font-body mt-0.5 tracking-widest text-amber hidden sm:block"
                style={{ fontSize: "11px" }}
              >
                Vedic Astrology
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex flex-1 items-center justify-center gap-7"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={`relative pb-1 font-display text-[13px] uppercase tracking-wide transition-colors ${
                  isActive(href) ? "text-amber" : "text-ink hover:text-amber"
                }`}
              >
                {label}
                {isActive(href) && (
                  <span
                    className="absolute bottom-0 left-0 right-0 block h-[2px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
                    }}
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Cart — desktop only */}
            <button
              onClick={openDrawer}
              aria-label={`Open cart${count > 0 ? `, ${count} item${count > 1 ? "s" : ""}` : ""}`}
              className="relative hidden lg:flex h-[40px] w-[40px] items-center justify-center rounded-full text-ink transition-colors hover:text-amber"
            >
              <CartIcon />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-amber px-1 font-display text-[9px] font-bold leading-none text-cream">
                  {count}
                </span>
              )}
            </button>

            {/* Book CTA — desktop only */}
            <div className="hidden lg:block">
              <Link
                href="/consultations"
                className="btn btn-solid"
                style={{ borderRadius: "50px", padding: "10px 22px" }}
              >
                Book Consultation
              </Link>
            </div>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="flex h-[40px] w-[40px] items-center justify-center rounded-full text-ink transition-colors hover:text-amber lg:hidden"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6"  x2="21" y2="6"  />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ──────────────────────────────────────────────── */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Panel — slides in from right */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-50 h-full w-[85vw] max-w-[420px] bg-white flex flex-col"
          >
            {/* Drawer top: logo + close */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8ddd0]">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <Logo className="h-[34px] w-[34px]" />
                <div>
                  <p className="font-display font-bold leading-none tracking-[0.03em] text-ink text-lg">
                    ASTRO PRAKASH
                  </p>
                  <p
                    className="font-body mt-0.5 tracking-widest text-amber"
                    style={{ fontSize: "10px" }}
                  >
                    Vedic Astrology
                  </p>
                </div>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full text-ink transition-colors hover:text-amber"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <line x1="4" y1="4" x2="20" y2="20" />
                  <line x1="20" y1="4" x2="4"  y2="20" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav
              className="flex-1 overflow-y-auto px-6 py-4 flex flex-col"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-4 font-display text-[18px] border-b border-[#e8ddd0]/60 transition-colors last:border-0 ${
                    isActive(href) ? "text-amber" : "text-ink hover:text-amber"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Bottom CTAs */}
            <div className="px-6 py-6 border-t border-[#e8ddd0] flex flex-col gap-3">
              <Link
                href="/consultations"
                onClick={() => setMobileOpen(false)}
                className="btn btn-solid w-full text-center"
                style={{ borderRadius: "50px", minHeight: "52px", padding: "14px 24px" }}
              >
                Book Consultation
              </Link>
              <button
                onClick={() => { setMobileOpen(false); openDrawer(); }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#e8ddd0] py-3 font-display text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-amber hover:text-amber"
                style={{ minHeight: "52px" }}
              >
                <CartIcon />
                {count > 0 ? `Cart · ${count}` : "View Cart"}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
