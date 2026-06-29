"use client";

import { useState, useMemo, useEffect, useTransition } from "react";
import { GEMS, RUDS } from "@/lib/data";
import { ProductCard } from "./product-card";

type TypeFilter = "all" | "gem" | "rud";
type SortKey   = "recommended" | "price-asc" | "price-desc" | "rating";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "Recommended"      },
  { value: "price-asc",   label: "Price: Low → High" },
  { value: "price-desc",  label: "Price: High → Low" },
  { value: "rating",      label: "Top Rated"         },
];

const PRICE_RANGES = [
  { label: "Any"           },
  { label: "< ₹5k",  max: 4999              },
  { label: "₹5–20k", min: 5000,  max: 20000 },
  { label: "> ₹20k", min: 20001             },
];

const TYPE_TABS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All"       },
  { value: "gem", label: "Stones"    },
  { value: "rud", label: "Rudraksha" },
];

const ALL_ITEMS = [
  ...GEMS.map((item, idx) => ({ item, type: "gem" as const, idx })),
  ...RUDS.map((item, idx) => ({ item, type: "rud" as const, idx })),
];

function testPrice(rangeIdx: number, price: number) {
  const r = PRICE_RANGES[rangeIdx];
  if (r.min !== undefined && price < r.min) return false;
  if (r.max !== undefined && price > r.max) return false;
  return true;
}

// ── Shared chip component ────────────────────────────────────────────────────

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full px-3 py-1 font-display text-[11px] uppercase tracking-[0.08em] transition-all duration-150"
      style={{
        background: active
          ? "linear-gradient(160deg,#ffc881 6%,#b4690e 50%,#ffc881 95%)"
          : "transparent",
        border: active ? "none" : "1px solid #e0c39a",
        color: active ? "#3a1306" : "#8b5e3c",
        fontWeight: active ? 600 : 400,
      }}
    >
      {label}
    </button>
  );
}

// ── Accordion section ────────────────────────────────────────────────────────

function FilterSection({
  title, badge, children, defaultOpen = true,
}: {
  title: string; badge?: number; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#f0e8dc] last:border-0 py-3">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="flex items-center gap-2">
          <span className="font-display text-[11px] uppercase tracking-[0.16em] font-semibold" style={{ color: "#3a1306" }}>
            {title}
          </span>
          {badge ? (
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold"
              style={{ background: "#b4690e", color: "#fff7ec" }}>
              {badge}
            </span>
          ) : null}
        </span>
        <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="#a87d59" strokeWidth="1.5" strokeLinecap="round"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true">
          <polyline points="1,4 6,9 11,4" />
        </svg>
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

// ── Filter content (shared between sidebar and drawer) ───────────────────────

function FilterContent({
  typeFilter, setTypeFilter,
  selectedPlanets, setSelectedPlanets,
  selectedBenefits, setSelectedBenefits,
  priceIdx, setPriceIdx,
  planets, benefits,
  toggle,
}: {
  typeFilter: TypeFilter; setTypeFilter: (v: TypeFilter) => void;
  selectedPlanets: string[]; setSelectedPlanets: (v: string[]) => void;
  selectedBenefits: string[]; setSelectedBenefits: (v: string[]) => void;
  priceIdx: number; setPriceIdx: (v: number) => void;
  planets: string[]; benefits: string[];
  toggle: <T>(arr: T[], val: T) => T[];
}) {
  return (
    <div>
      {/* Category */}
      <FilterSection title="Category" defaultOpen={true}>
        <div className="flex flex-wrap gap-1.5">
          {TYPE_TABS.map(({ value, label }) => (
            <Chip key={value} label={label} active={typeFilter === value}
              onClick={() => { setTypeFilter(value); setSelectedPlanets([]); }} />
          ))}
        </div>
      </FilterSection>

      {/* Planet */}
      <FilterSection title="Planet" badge={selectedPlanets.length || undefined} defaultOpen={true}>
        <div className="flex flex-wrap gap-1.5">
          {planets.map(val => (
            <Chip key={val} label={val} active={selectedPlanets.includes(val)}
              onClick={() => setSelectedPlanets(toggle(selectedPlanets, val))} />
          ))}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price" badge={priceIdx !== 0 ? 1 : undefined} defaultOpen={true}>
        <div className="flex flex-wrap gap-1.5">
          {PRICE_RANGES.map((range, i) => (
            <Chip key={range.label} label={range.label} active={priceIdx === i}
              onClick={() => setPriceIdx(i)} />
          ))}
        </div>
      </FilterSection>

      {/* Benefit */}
      <FilterSection title="Benefit" badge={selectedBenefits.length || undefined} defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5">
          {benefits.map(val => (
            <Chip key={val} label={val} active={selectedBenefits.includes(val)}
              onClick={() => setSelectedBenefits(toggle(selectedBenefits, val))} />
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export function CombinedShopLayout() {
  const [typeFilter,       setTypeFilter]       = useState<TypeFilter>("all");
  const [selectedPlanets,  setSelectedPlanets]  = useState<string[]>([]);
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [priceIdx,         setPriceIdx]         = useState(0);
  const [sort,             setSort]             = useState<SortKey>("recommended");
  const [drawerOpen,       setDrawerOpen]       = useState(false);
  const [, startTransition]                     = useTransition();

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const typeFiltered = useMemo(() =>
    typeFilter === "all" ? ALL_ITEMS : ALL_ITEMS.filter(e => e.type === typeFilter),
  [typeFilter]);

  const planets = useMemo(() => {
    const seen = new Set<string>(); const out: string[] = [];
    for (const { item } of typeFiltered) if (!seen.has(item.planet)) { seen.add(item.planet); out.push(item.planet); }
    return out;
  }, [typeFiltered]);

  const benefits = useMemo(() => {
    const seen = new Set<string>(); const out: string[] = [];
    for (const { item } of typeFiltered) if (!seen.has(item.benefit)) { seen.add(item.benefit); out.push(item.benefit); }
    return out;
  }, [typeFiltered]);

  const filtered = useMemo(() =>
    typeFiltered.filter(({ item }) => {
      if (selectedPlanets.length  && !selectedPlanets.includes(item.planet))   return false;
      if (selectedBenefits.length && !selectedBenefits.includes(item.benefit)) return false;
      return testPrice(priceIdx, item.price);
    }),
  [typeFiltered, selectedPlanets, selectedBenefits, priceIdx]);

  const sorted = useMemo(() => {
    const c = [...filtered];
    switch (sort) {
      case "price-asc":  return c.sort((a, b) => a.item.price  - b.item.price);
      case "price-desc": return c.sort((a, b) => b.item.price  - a.item.price);
      case "rating":     return c.sort((a, b) => b.item.rating - a.item.rating);
      default:           return c;
    }
  }, [filtered, sort]);

  function toggle<T>(arr: T[], val: T): T[] {
    return arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];
  }
  function clearAll() {
    startTransition(() => {
      setTypeFilter("all"); setSelectedPlanets([]); setSelectedBenefits([]); setPriceIdx(0);
    });
  }

  function handleSetTypeFilter(v: TypeFilter) { startTransition(() => setTypeFilter(v)); }
  function handleSetSelectedPlanets(v: string[]) { startTransition(() => setSelectedPlanets(v)); }
  function handleSetSelectedBenefits(v: string[]) { startTransition(() => setSelectedBenefits(v)); }
  function handleSetPriceIdx(v: number) { startTransition(() => setPriceIdx(v)); }

  const activeFilterCount =
    (typeFilter !== "all" ? 1 : 0) +
    selectedPlanets.length +
    selectedBenefits.length +
    (priceIdx !== 0 ? 1 : 0);

  const filterProps = {
    typeFilter,  setTypeFilter:       handleSetTypeFilter,
    selectedPlanets, setSelectedPlanets:   handleSetSelectedPlanets,
    selectedBenefits, setSelectedBenefits: handleSetSelectedBenefits,
    priceIdx,    setPriceIdx:         handleSetPriceIdx,
    planets, benefits, toggle,
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-7 py-10 lg:py-16">

      {/* ── Mobile sticky bar ─────────────────────────────────────────────── */}
      <div
        className="sticky z-20 flex items-center gap-3 mb-6 lg:hidden"
        style={{ top: "68px", background: "#fff7ec", paddingTop: "8px", paddingBottom: "8px" }}
      >
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#e0c39a] bg-white px-4 font-display text-[12px] uppercase tracking-[0.1em]"
          style={{ minHeight: "40px", color: activeFilterCount ? "#b4690e" : "#8b5e3c" }}
        >
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <line x1="2" y1="4" x2="14" y2="4" />
            <line x1="4" y1="8" x2="12" y2="8" />
            <line x1="6" y1="12" x2="10" y2="12" />
          </svg>
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold"
              style={{ background: "#b4690e", color: "#fff7ec" }}>
              {activeFilterCount}
            </span>
          )}
        </button>

        <select
          value={sort}
          onChange={e => setSort(e.target.value as SortKey)}
          className="flex-1 rounded-full border border-[#e0c39a] bg-white px-3 py-2 font-body text-[13px] text-ink"
          style={{ cursor: "pointer" }}
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        <p className="shrink-0 font-body text-muted" style={{ fontSize: "13px" }}>
          <strong className="text-ink">{sorted.length}</strong>/{ALL_ITEMS.length}
        </p>
      </div>

      {/* ── Mobile bottom drawer ──────────────────────────────────────────── */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
            className="fixed bottom-0 left-0 right-0 z-50 flex flex-col rounded-t-2xl bg-white"
            style={{ maxHeight: "82vh" }}
          >
            {/* Handle */}
            <div className="mx-auto mt-3 mb-1 h-1 w-8 rounded-full" style={{ background: "#e0c39a" }} />

            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#f0e8dc]">
              <p className="font-display text-[12px] uppercase tracking-[0.18em] font-semibold" style={{ color: "#3a1306" }}>
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </p>
              {activeFilterCount > 0 && (
                <button type="button" onClick={clearAll}
                  className="font-display text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-amber"
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#a87d59" }}>
                  Clear all
                </button>
              )}
            </div>

            {/* Scrollable filter body */}
            <div className="flex-1 overflow-y-auto px-5 py-2">
              <FilterContent {...filterProps} />
            </div>

            {/* Done button */}
            <div className="px-5 py-4 border-t border-[#f0e8dc]">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="btn btn-solid w-full"
                style={{ borderRadius: "50px", minHeight: "48px" }}
              >
                Show {sorted.length} item{sorted.length !== 1 ? "s" : ""}
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── Desktop layout ────────────────────────────────────────────────── */}
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-[220px_1fr]">

        {/* Desktop sidebar */}
        <aside role="complementary" aria-label="Product filters" className="hidden lg:block" style={{ alignSelf: "start", position: "sticky", top: "88px" }}>
          <div className="rounded-[14px] border border-[#e8ddd0] bg-white px-4 py-3">
            <div className="flex items-center justify-between mb-1 pb-3 border-b border-[#f0e8dc]">
              <p className="font-display text-[12px] uppercase tracking-[0.18em] font-semibold" style={{ color: "#3a1306" }}>
                Filters
              </p>
              {activeFilterCount > 0 && (
                <button type="button" onClick={clearAll}
                  className="font-display text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-amber"
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#a87d59" }}>
                  Clear all
                </button>
              )}
            </div>
            <FilterContent {...filterProps} />
          </div>
        </aside>

        {/* Main content */}
        <div>
          {/* Desktop top bar */}
          <div className="hidden lg:flex items-center justify-between gap-4 mb-6">
            <p className="font-body text-muted" style={{ fontSize: "14px" }}>
              <strong className="text-ink">{sorted.length}</strong> of <strong className="text-ink">{ALL_ITEMS.length}</strong> items
            </p>
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortKey)}
              className="rounded-full border border-[#e8ddd0] bg-white px-4 py-2 font-body text-[13px] text-ink"
              style={{ cursor: "pointer" }}
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {sorted.length === 0 ? (
            <div className="flex items-center justify-center rounded-[14px] border border-[#e8ddd0] bg-white" style={{ minHeight: "260px" }}>
              <p className="font-body italic text-muted" style={{ fontSize: "17px" }}>
                No items match these filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
              {sorted.map(({ item, type, idx }) => (
                <ProductCard key={`${type}-${idx}`} item={item} type={type} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
