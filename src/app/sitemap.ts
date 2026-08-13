import type { MetadataRoute } from "next";
import { properties } from "@/lib/properties";

const BASE_URL = "https://www.immosparis.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/biens`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/estimation`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/agences`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/a-propos`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = properties.map((p) => ({
    url: `${BASE_URL}/biens/${p.id}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...propertyRoutes];
}
