import type { Lang } from "@/lib/lang";
import { getT } from "@/lib/i18n";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Angka } from "./Angka";
import { Guru } from "./Guru";
import { FasilitasDaftar } from "./Fasilitas";
import { Galeri } from "./Galeri";
import { AskWidget } from "./AskWidget";
import { Testimoni } from "./Testimoni";
import { Closing } from "./Closing";
import { Berita } from "./Berita";
import { Faq } from "./Faq";
import { Lokasi } from "./Lokasi";
import { Prestasi } from "./Prestasi";
import { Program } from "./Program";
import { Inklusi } from "./Inklusi";
import { OffscreenPause } from "./OffscreenPause";

// Tinggi tiap section mengikuti isinya (tidak ada tinggi tetap berbasis layar), supaya tidak terpotong di laptop pendek.
export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <a href="#konten" className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-gold-400 px-5 py-3 font-semibold text-navy-900 shadow-lift transition-transform focus:translate-y-0">
        {getT(lang).ui.skip}
      </a>
      <Navbar lang={lang} />
      <main id="konten" tabIndex={-1} className="flex-1 outline-none">
        <Hero lang={lang} />
        <About lang={lang} />
        <Angka lang={lang} />
        <Program lang={lang} />
        <FasilitasDaftar lang={lang} />
        <Inklusi lang={lang} />
        <Guru lang={lang} />
        <Prestasi lang={lang} />
        <Galeri lang={lang} />
        <Testimoni lang={lang} />
        <Berita lang={lang} />
        <Faq lang={lang} />
        <Lokasi lang={lang} />
      </main>
      <Closing lang={lang} />
      <AskWidget lang={lang} />
      <OffscreenPause />
    </>
  );
}
