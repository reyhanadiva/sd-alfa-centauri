import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

// 404 untuk semua alamat yang tidak ada. Dua bahasa sekaligus, karena belum tahu pengunjung datang dari versi mana.
export const metadata: Metadata = {
  title: "Halaman tidak ditemukan | SD Alfa Centauri",
  description: "Halaman yang dicari tidak ada. Kembali ke beranda SD Alfa Centauri.",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="id" className="h-full">
      <body className="relative isolate flex min-h-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#3ba7ee_0%,#48b9f2_40%,#8fd3fb_75%,#cdeeff_100%)] px-6 py-16 text-center">
        <div aria-hidden className="absolute -right-10 top-10 -z-10 w-40 sm:right-[12%] sm:w-52">
          <Image src="/toys/planet-orange-v2.webp" alt="" width={350} height={259} className="bob h-auto w-full" />
        </div>
        <div aria-hidden className="absolute -left-6 bottom-16 -z-10 w-32 sm:left-[10%] sm:w-40">
          <Image src="/toys/cloud-v2.webp" alt="" width={326} height={227} className="h-auto w-full" />
        </div>
        <Image src="/toys/ufo.webp" alt="" width={344} height={282} loading="eager" className="bob h-auto w-40 drop-shadow-[0_14px_18px_rgb(20_70_140/0.3)] sm:w-52" />
        <p className="mt-6 font-display text-[clamp(4.5rem,16vw,8rem)] font-black leading-none tracking-[-0.04em] text-ink [text-shadow:0_6px_0_rgb(255_255_255/0.7)]">404</p>
        <h1 className="mt-3 max-w-xl text-balance font-display text-[clamp(1.6rem,5vw,2.4rem)] font-black leading-tight !text-ink">
          Halaman ini sedang terbang ke luar angkasa
        </h1>
        <p className="mt-2 max-w-md text-[17px] font-medium text-navy-900">
          Alamatnya mungkin salah ketik atau halamannya sudah dipindah.
          <span className="mt-1 block text-[15px] text-navy-800" lang="en">This page has drifted off into space.</span>
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-toy-yellow px-6 font-display text-[16px] font-bold text-navy-900 shadow-[0_6px_0_0_#d99a00] transition-[translate,box-shadow] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_0_#d99a00]">
            Kembali ke beranda
          </Link>
          <Link href="/en" lang="en" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-display text-[16px] font-bold text-navy-900 shadow-[0_6px_0_0_#9fcbe8] transition-[translate,box-shadow] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_0_#9fcbe8]">
            English home
          </Link>
        </div>
      </body>
    </html>
  );
}
