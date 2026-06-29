"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const ZodiacSection = dynamic(
  () => import("@/components/zodiac-section"),
  { ssr: false }
);
const ShopPreview = dynamic(
  () => import("@/components/shop-preview").then(m => ({ default: m.ShopPreview })),
  { ssr: false }
);
const TestimonialsSection = dynamic(
  () => import("@/components/testimonials-section"),
  { ssr: false }
);

export function LazyBelowFold() {
  return (
    <>
      <Suspense fallback={<div style={{ minHeight: "360px" }} aria-hidden="true" />}>
        <ZodiacSection />
      </Suspense>
      <Suspense fallback={<div style={{ minHeight: "420px" }} aria-hidden="true" />}>
        <ShopPreview />
      </Suspense>
      <Suspense fallback={<div style={{ minHeight: "280px" }} aria-hidden="true" />}>
        <TestimonialsSection />
      </Suspense>
    </>
  );
}
