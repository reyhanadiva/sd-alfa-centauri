import type { Metadata, Viewport } from "next";
import { getT, type Lang } from "./i18n";

// Alamat situs untuk metadata, gambar pratinjau, sitemap, robots, JSON-LD. Urutan:
// 1) env NEXT_PUBLIC_SITE_URL (bila diisi), 2) domain produksi Vercel (otomatis; berubah sendiri saat domain
// sdalfacentauri.sch.id dipasang di Vercel), 3) domain resmi sekolah.
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelProd ? `https://${vercelProd}` : "https://sdalfacentauri.sch.id")
).replace(/\/$/, "");
const base = siteUrl;

// Warna bilah browser HP = langit hero di atas halaman.
export const viewport: Viewport = { themeColor: "#3ba7ee", width: "device-width", initialScale: 1 };

export function metaFor(lang: Lang): Metadata {
  const t = getT(lang);
  return {
    metadataBase: new URL(base),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: t.path, languages: { id: "/", en: "/en", "x-default": "/" } },
    openGraph: { title: t.meta.ogTitle, description: t.meta.ogDescription, locale: t.ogLocale, type: "website", url: t.path, siteName: "SD Alfa Centauri" },
    twitter: { card: "summary_large_image", title: t.meta.ogTitle, description: t.meta.ogDescription },
    formatDetection: { telephone: false },
  };
}
