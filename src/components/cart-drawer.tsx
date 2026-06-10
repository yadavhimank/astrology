"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { inr } from "@/lib/helpers";

export function CartDrawer() {
  const { items, drawerOpen, closeDrawer, changeQty, removeItem, cartSubtotal } =
    useCart();

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={closeDrawer}
        className={`fixed inset-0 z-40 transition-opacity duration-[400ms] ${
          drawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{
          backgroundColor: "rgba(58,19,6,0.5)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
        }}
      />

      {/* Drawer */}
      <aside
        aria-label="Shopping cart"
        className="fixed right-0 top-0 z-50 flex h-full w-full sm:w-[400px] sm:max-w-[90vw] flex-col bg-cream"
        style={{
          borderLeft: "2px solid #b4690e",
          transform: drawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.4, 0, 0.1, 1)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            Cart
          </h2>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="flex h-8 w-8 items-center justify-center text-xl leading-none text-muted transition-colors hover:text-ink"
          >
            ×
          </button>
        </div>

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <p className="mt-14 text-center font-body text-base leading-relaxed text-muted">
              Your cart is empty.
              <br />
              The stars await your selection.
            </p>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.id} className="flex items-start gap-4">
                  {/* Color swatch */}
                  <span
                    className="mt-0.5 h-9 w-9 shrink-0 rounded-card"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="font-body text-sm text-muted2">{item.planet}</p>

                    {/* Qty controls */}
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center overflow-hidden rounded-input border border-line">
                        <button
                          onClick={() => changeQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 font-display text-sm text-muted transition-colors hover:bg-cream2 hover:text-amber"
                        >
                          −
                        </button>
                        <span className="min-w-[1.75rem] px-1 text-center font-display text-sm font-semibold text-ink">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => changeQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 font-display text-sm text-muted transition-colors hover:bg-cream2 hover:text-amber"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="font-body text-xs text-muted2 transition-colors hover:text-amber"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Line price */}
                  <span className="shrink-0 font-display text-sm font-semibold text-ink">
                    {inr(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs uppercase tracking-[0.14em] text-muted">
                Total
              </span>
              <span className="font-display text-lg font-semibold text-ink">
                {inr(cartSubtotal())}
              </span>
            </div>
            <Link
              href="/cart"
              onClick={closeDrawer}
              className="btn btn-solid block w-full text-center"
            >
              View Cart &amp; Checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
