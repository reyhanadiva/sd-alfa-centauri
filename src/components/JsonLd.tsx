import { lokasi, site } from "@/lib/site";
import { siteUrl } from "@/lib/meta";
import { getT, type Lang } from "@/lib/i18n";

// Data terstruktur (schema.org) agar mesin pencari mengenali sekolah: nama, alamat, kontak, Instagram.
// Hanya fakta yang tertulis di situs (lib/site.ts, konten). Tanggal berdiri: "Sejak 12 Juli 2009" (seksi Angka).
export function JsonLd({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const data = {
    "@context": "https://schema.org",
    "@type": "ElementarySchool",
    name: site.name,
    alternateName: "SD Alfa Centauri Bandung",
    url: `${siteUrl}${t.path === "/" ? "/" : t.path}`,
    logo: `${siteUrl}/images/logo-star.png`,
    description: t.meta.description,
    slogan: site.tagline,
    foundingDate: "2009-07-12",
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Terate No. 10",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      postalCode: "40273",
      addressCountry: "ID",
    },
    // Koordinat dan kode pos dari profil Google Maps "SD Alfa Centauri" (Jl. Terate No.10, Samoja, Batununggal), dicek 16 Des 2026.
    geo: { "@type": "GeoCoordinates", latitude: -6.9199229, longitude: 107.6250142 },
    hasMap: lokasi.mapLink,
    sameAs: [site.instagram],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
