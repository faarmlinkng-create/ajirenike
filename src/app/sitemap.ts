import type { MetadataRoute } from "next";
import { SERVICE_SLUGS } from "@/lib/config";
import { CASE_STUDIES } from "@/lib/content";
import { CITY_PAGES } from "@/lib/cities";
import { STORE_PRODUCTS } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"
  ) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    entry("/about", 0.8),
    entry("/work", 0.8),
    entry("/store", 0.8, "weekly"),
    entry("/marketing-agency", 0.8),
    ...SERVICE_SLUGS.map((s) => entry(`/services/${s}`, 0.9)),
    ...CITY_PAGES.map((c) => entry(`/marketing-agency/${c.slug}`, 0.8)),
    ...CASE_STUDIES.map((c) => entry(`/work/${c.id}`, 0.7)),
    ...STORE_PRODUCTS.map((p) => entry(`/store/${p.slug}`, 0.7)),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ];
}
