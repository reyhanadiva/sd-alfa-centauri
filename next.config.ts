import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Halaman 404 bertema untuk semua alamat yang tidak ada (situs punya dua root layout: ID dan EN)
  experimental: { globalNotFound: true },
  partialPrefetching: true,
  // Foto: dikirim sebagai WebP oleh pengoptimal gambar; kualitas 80 untuk foto (Photo), 75 untuk ilustrasi.
  images: { formats: ["image/webp"], qualities: [75, 80] },
  // Header keamanan dasar (tanpa CSP ketat, karena situs memuat YouTube, Google Maps, dan foto Pexels).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
