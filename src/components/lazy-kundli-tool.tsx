"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const KundliTool = dynamic(
  () => import("@/components/kundli-tool").then(m => ({ default: m.KundliTool })),
  { ssr: false }
);

export function LazyKundliTool() {
  return (
    <Suspense fallback={<div style={{ minHeight: "440px" }} aria-hidden="true" />}>
      <KundliTool />
    </Suspense>
  );
}
