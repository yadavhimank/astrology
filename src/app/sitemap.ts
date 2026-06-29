import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://astroprakash.com";

  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((svc) => ({
    url: `${base}/service/${svc.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    { url: base,                     changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/consultations`,  changeFrequency: "weekly",  priority: 0.9 },
    { url: `${base}/kundli`,         changeFrequency: "weekly",  priority: 0.9 },
    { url: `${base}/learn`,          changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/shop`,           changeFrequency: "weekly",  priority: 0.8 },
    { url: `${base}/contact`,        changeFrequency: "monthly", priority: 0.5 },
    ...serviceEntries,
  ];
}
