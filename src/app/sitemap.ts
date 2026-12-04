import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/meta";

// Dua halaman (Indonesia "/" dan English "/en"), saling ditautkan sebagai versi bahasa.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { id: `${siteUrl}/`, en: `${siteUrl}/en` };
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/en`, changeFrequency: "weekly", priority: 0.8, alternates: { languages } },
  ];
}
