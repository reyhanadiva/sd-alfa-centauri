import type { MetadataRoute } from "next";

// Untuk "Tambahkan ke layar utama" di HP orang tua. Warna mengikuti langit hero.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SD Alfa Centauri Bandung",
    short_name: "SD Alfa Centauri",
    description: "Sekolah dasar inklusif di Bandung: Taqwa, Cerdas, Kreatif.",
    lang: "id",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#3ba7ee",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
