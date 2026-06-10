"use client";

import { useCart } from "@/lib/cart-context";

export function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="z-[60] whitespace-nowrap rounded-card px-6 py-3 font-display text-[15px] text-gold-lt pointer-events-none"
      style={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        backgroundColor: "#3a1306",
        animation: "toast-slide-up 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      }}
    >
      {toast}
    </div>
  );
}
