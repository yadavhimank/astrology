"use client";

import Link from "next/link";
import type { Gem, Rudraksha } from "@/lib/types";
import { GemSVG, RudSVG, inr } from "@/lib/helpers";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  item: Gem | Rudraksha;
  type: "gem" | "rud";
  index: number;
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 2L3 4v4c0 3.3 2.2 5.5 5 6 2.8-.5 5-2.7 5-6V4L8 2z" />
      <polyline points="5.5,8 7,9.5 10.5,6" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor" aria-hidden="true">
      <path d="M6 0 L6.8 4.5 L11 6 L6.8 7.5 L6 12 L5.2 7.5 L1 6 L5.2 4.5 Z" />
    </svg>
  );
}

export function ProductCard({ item, type, index }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group relative overflow-hidden rounded-[14px] bg-white border border-[#f0e8dc] transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(74,26,8,0.12)]">

      {/* ── Image area ─────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden"
        style={{
          aspectRatio: "1 / 1",
          background: `radial-gradient(ellipse 75% 75% at 50% 55%, ${item.color}30, ${item.color}10, #f8f0e6)`,
        }}
      >
        {/* Product graphic */}
        <div className="absolute inset-0 flex items-center justify-center scale-[1.15]">
          {type === "gem" ? <GemSVG color={item.color} /> : <RudSVG color={item.color} />}
        </div>

        {/* Energized badge */}
        <span
          className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 font-display text-[10px] uppercase tracking-[0.1em]"
          style={{
            backgroundColor: "rgba(255,247,236,0.92)",
            border: "1px solid #ecd9bf",
            color: "#b4690e",
            backdropFilter: "blur(4px)",
          }}
        >
          <SparkleIcon />
          Energized
        </span>

        {/* Add to cart — slides up on hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => addToCart(type, index)}
            aria-label={`Add ${item.name} to cart`}
            className="w-full rounded-full py-2.5 font-display text-[12px] uppercase tracking-[0.12em] text-[#3a1306] transition-colors"
            style={{
              background: "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
              boxShadow: "0 4px 16px rgba(58,19,6,0.2)",
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* ── Info row ───────────────────────────────────────────────── */}
      <div className="px-4 pt-3 pb-4">
        <h4
          className="font-display font-semibold text-ink mb-2 truncate"
          style={{ fontSize: "15px", letterSpacing: "0.01em" }}
        >
          {item.name}
        </h4>
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-display font-bold"
            style={{ fontSize: "16px", color: "#b4690e" }}
          >
            {inr(item.price)}
          </span>
          <button
            className="flex items-center gap-1 font-body transition-colors hover:text-ink"
            style={{ fontSize: "11px", color: "#a87d59" }}
            aria-label="View lab certificate"
          >
            <ShieldCheckIcon />
            View Lab Certificate
          </button>
        </div>
        {type === "gem" && (
          <div className="mt-2.5 border-t border-[#f0e8dc] pt-2.5">
            <Link
              href="/service/gemstone"
              className="font-body transition-colors hover:text-ink"
              style={{ fontSize: "12px", color: "#a87d59" }}
            >
              Which stone is right for you? Book a gemstone consultation →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
