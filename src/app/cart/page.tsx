import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart-page-client";

export const metadata: Metadata = {
  title: "Cart & Checkout — Divyadrishti",
  description:
    "Review your cart, enter your address and complete your order.",
};

export default function CartPage() {
  return <CartPageClient />;
}
