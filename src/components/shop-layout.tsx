"use client";

import { useState, useMemo } from "react";
import type { Gem, Rudraksha } from "@/lib/types";
import { ProductCard } from "./product-card";

type AnyItem = Gem | Rudraksha;
type SortKey = "recommended" | "price-asc" | "price-desc" | "rating";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "Recommended"      },
  { value: "price-asc",   label: "Price low → high" },
  { value: "price-desc",  label: "Price high → low" },
  { value: "rating",      label: "Top rated"        },
];

export interface PriceRange {
  label: string;
  min?: number;
  max?: number;
}

function testPrice(range: PriceRange, price: number): boolean {
  if (range.min !== undefined && price < range.min) return false;
  if (range.max !== undefined && price > range.max) return false;
  return true;
}

interface ShopLayoutProps {
  items: AnyItem[];
  type: "gem" | "rud";
  primaryKey: "planet" | "mukhi";
  primaryLabel: string;
  priceRanges: PriceRange[];
  countLabel: string;
}

function getPrimVal(item: AnyItem, key: "planet" | "mukhi"): string {
  if (key === "planet") return item.planet;
  return (item as { mukhi?: string }).mukhi ?? "";
}

export function ShopLayout({
  items,
  type,
  primaryKey,
  primaryLabel,
  priceRanges,
  countLabel,
}: ShopLayoutProps) {
  const [selectedPrimary,  setSelectedPrimary]  = useState<string[]>([]);
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [priceIdx,         setPriceIdx]         = useState(0);
  const [sort,             setSort]             = useState<SortKey>("recommended");
  const [filtersOpen,      setFiltersOpen]      = useState(false);

  // Auto-derive unique filter values in data order
  const primaryValues = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of items) {
      const v = getPrimVal(item, primaryKey);
      if (!seen.has(v)) { seen.add(v); out.push(v); }
    }
    return out;
  }, [items, primaryKey]);

  const benefitValues = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of items) {
      if (!seen.has(item.benefit)) { seen.add(item.benefit); out.push(item.benefit); }
    }
    return out;
  }, [items]);

  // Attach original index before filtering/sorting
  const indexed = useMemo(
    () => items.map((item, idx) => ({ item, idx })),
    [items]
  );

  const filtered = useMemo(() => {
    return indexed.filter(({ item }) => {
      if (selectedPrimary.length && !selectedPrimary.includes(getPrimVal(item, primaryKey))) return false;
      if (selectedBenefits.length && !selectedBenefits.includes(item.benefit)) return false;
      if (!testPrice(priceRanges[priceIdx], item.price)) return false;
      return true;
    });
  }, [indexed, selectedPrimary, selectedBenefits, priceIdx, priceRanges, primaryKey]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    switch (sort) {
      case "price-asc":  return copy.sort((a, b) => a.item.price   - b.item.price);
      case "price-desc": return copy.sort((a, b) => b.item.price   - a.item.price);
      case "rating":     return copy.sort((a, b) => b.item.rating  - a.item.rating);
      default:           return copy.sort((a, b) => a.idx          - b.idx);
    }
  }, [filtered, sort]);

  function togglePrimary(val: string) {
    setSelectedPrimary(prev =>
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  }
  function toggleBenefit(val: string) {
    setSelectedBenefits(prev =>
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  }
  function clearAll() {
    setSelectedPrimary([]);
    setSelectedBenefits([]);
    setPriceIdx(0);
    setSort("recommended");
  }

  const hasFilters = selectedPrimary.length > 0 || selectedBenefits.length > 0 || priceIdx !== 0;

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 py-12 lg:py-20">
      {/* Mobile filters toggle */}
      <div className="flex items-center justify-between mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setFiltersOpen(o => !o)}
          className="flex items-center gap-2 rounded-card border border-line bg-card px-4 font-display text-[12px] uppercase tracking-[0.12em] text-amber"
          style={{ minHeight: "44px" }}
        >
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <line x1="3" y1="5" x2="17" y2="5" />
            <line x1="6" y1="10" x2="14" y2="10" />
            <line x1="9" y1="15" x2="11" y2="15" />
          </svg>
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>
        <p className="font-body text-muted" style={{ fontSize: "14px" }}>
          <strong className="font-semibold text-ink">{sorted.length}</strong>
          {" of "}
          <strong className="font-semibold text-ink">{items.length}</strong>
          {" "}{countLabel}
        </p>
      </div>

      <div
        className="grid gap-8 grid-cols-1 lg:grid-cols-[248px_1fr]"
      >
        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <aside
          className={`${filtersOpen ? "block" : "hidden"} lg:block lg:sticky`}
          style={{ alignSelf: "start", top: "88px" }}
        >
          <div
            className="rounded-[14px] border border-[#e8ddd0] bg-white"
            style={{ padding: "20px 18px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#f0e8dc]">
              <p
                className="font-display text-[12px] uppercase tracking-[0.18em] font-semibold"
                style={{ color: "#3a1306" }}
              >
                Filters
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearAll}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    color: "#a87d59",
                  }}
                  className="font-display text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-amber"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Primary filter */}
            <div className="mb-6">
              <p
                className="font-display text-[12px] uppercase tracking-[0.12em] mb-3"
                style={{ color: "#5a2e1c" }}
              >
                {primaryLabel}
              </p>
              <div className="flex flex-col gap-2">
                {primaryValues.map(val => (
                  <label
                    key={val}
                    className="flex items-center gap-2.5 cursor-pointer select-none py-1.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPrimary.includes(val)}
                      onChange={() => togglePrimary(val)}
                      style={{ accentColor: "#c89247", width: "15px", height: "15px", flexShrink: 0, cursor: "pointer" }}
                    />
                    <span className="font-body text-ink2" style={{ fontSize: "14px", lineHeight: 1.4 }}>
                      {val}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Benefit filter */}
            <div className="mb-6">
              <p
                className="font-display text-[12px] uppercase tracking-[0.12em] mb-3"
                style={{ color: "#5a2e1c" }}
              >
                Benefit
              </p>
              <div className="flex flex-col gap-2">
                {benefitValues.map(val => (
                  <label
                    key={val}
                    className="flex items-center gap-2.5 cursor-pointer select-none py-1.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBenefits.includes(val)}
                      onChange={() => toggleBenefit(val)}
                      style={{ accentColor: "#c89247", width: "15px", height: "15px", flexShrink: 0, cursor: "pointer" }}
                    />
                    <span className="font-body text-ink2" style={{ fontSize: "14px" }}>
                      {val}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price filter */}
            <div>
              <p
                className="font-display text-[12px] uppercase tracking-[0.12em] mb-3"
                style={{ color: "#5a2e1c" }}
              >
                Price
              </p>
              <div className="flex flex-col gap-2">
                {priceRanges.map((range, i) => (
                  <label
                    key={range.label}
                    className="flex items-center gap-2.5 cursor-pointer select-none py-1.5"
                  >
                    <input
                      type="radio"
                      name={`price-${type}`}
                      checked={priceIdx === i}
                      onChange={() => setPriceIdx(i)}
                      style={{ accentColor: "#c89247", width: "15px", height: "15px", flexShrink: 0, cursor: "pointer" }}
                    />
                    <span className="font-body text-ink2" style={{ fontSize: "14px" }}>
                      {range.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main: top bar + grid ──────────────────────────────────────────── */}
        <div>
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="font-body text-muted" style={{ fontSize: "15px" }}>
              Showing{" "}
              <strong className="font-semibold text-ink">{sorted.length}</strong>
              {" "}of{" "}
              <strong className="font-semibold text-ink">{items.length}</strong>
              {" "}{countLabel}
            </p>

            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortKey)}
              className="rounded-input border border-line bg-card px-3 py-1.5 font-body text-[14px] text-ink"
              style={{ cursor: "pointer", flexShrink: 0 }}
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Product grid or empty state */}
          {sorted.length === 0 ? (
            <div
              className="flex items-center justify-center rounded-panel border border-line bg-card"
              style={{ minHeight: "280px" }}
            >
              <p className="font-body italic text-muted" style={{ fontSize: "18px" }}>
                No {countLabel} match these filters.
              </p>
            </div>
          ) : (
            <div
              className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            >
              {sorted.map(({ item, idx }) => (
                <ProductCard
                  key={idx}
                  item={item}
                  type={type}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
