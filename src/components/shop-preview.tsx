"use client";

import { useState } from "react";
import Link from "next/link";
import { GEMS, RUDS } from "@/lib/data";
import { ProductCard } from "./product-card";

type FilterTab = "all" | "stones" | "rudraksha" | "bestsellers";

const TABS: { value: FilterTab; label: string }[] = [
  { value: "all",        label: "All Items"    },
  { value: "stones",     label: "Stones"       },
  { value: "rudraksha",  label: "Rudraksha"    },
  { value: "bestsellers",label: "Best Sellers" },
];

const ALL_PRODUCTS = [
  { item: GEMS[4],  type: "gem" as const, index: 4  },
  { item: GEMS[0],  type: "gem" as const, index: 0  },
  { item: GEMS[7],  type: "gem" as const, index: 7  },
  { item: RUDS[3],  type: "rud" as const, index: 3  },
  { item: RUDS[0],  type: "rud" as const, index: 0  },
  { item: RUDS[5],  type: "rud" as const, index: 5  },
];

export function ShopPreview() {
  const [tab, setTab] = useState<FilterTab>("all");

  const filtered = ALL_PRODUCTS.filter(({ item, type }) => {
    if (tab === "all")        return true;
    if (tab === "stones")     return type === "gem";
    if (tab === "rudraksha")  return type === "rud";
    if (tab === "bestsellers") return item.rating >= 4.8;
    return true;
  }).slice(0, 3);

  return (
    <section className="py-12 lg:py-20" style={{ backgroundColor: "#fdf2e1" }}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7">

        {/* Header */}
        <div className="text-center mb-8">
          <p className="eyebrow mb-3">The Store</p>
          <h2
            className="font-display font-semibold text-ink mb-3"
            style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
          >
            Sacred tools for spiritual alignment
          </h2>
          <p className="font-body text-muted mx-auto max-w-[560px]" style={{ fontSize: "18px" }}>
            Authentic, lab-certified gemstones and rudraksha curated to harmonise your cosmic energy.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {TABS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setTab(value)}
              className="rounded-full px-5 py-2 font-display text-[12px] uppercase tracking-[0.12em] transition-all duration-200"
              style={{
                background: tab === value
                  ? "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)"
                  : "transparent",
                border: tab === value ? "none" : "1.5px solid #e0c39a",
                color: tab === value ? "#3a1306" : "#8b5e3c",
                boxShadow: tab === value ? "0 4px 14px rgba(58,19,6,0.14)" : "none",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Product grid — always 3 cols on lg, 1/2 below */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ item, type, index }) => (
            <ProductCard key={`${type}-${index}`} item={item} type={type} index={index} />
          ))}
        </div>

        {/* Links */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10">
          <Link
            href="/shop"
            className="font-display text-[13px] uppercase tracking-[0.14em] text-amber transition-colors hover:text-ink"
          >
            Browse all items →
          </Link>
        </div>
      </div>
    </section>
  );
}
