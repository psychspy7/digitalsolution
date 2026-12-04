import type { MetadataRoute } from "next";
import { industries } from "@/lib/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://business.thekittycorp.com";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/library`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/refund-cancellation`, changeFrequency: "yearly", priority: 0.3 },
    ...industries.map((industry) => ({
      url: `${base}/${industry.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
