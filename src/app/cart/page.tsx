import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart-page-client";

export const metadata: Metadata = {
  title: "Cart & Checkout | Astro Prakash Vedic",
  description: "Review your cart and complete your order. Free shipping above ₹5,000.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartPageClient />;
}
