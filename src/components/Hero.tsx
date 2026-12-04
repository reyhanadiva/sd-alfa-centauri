import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { spmb } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { CertificateDialog } from "./CertificateDialog";
import { HeroScene } from "./hero/HeroScene";
import { Magnetic } from "./Magnetic";
import { MotionToggle } from "./MotionToggle";
import { Astronaut, Moon, RingPlanet, Satellite, Sparkle, UfoAlien } from "./space/Art";

const W = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className="word" style={{ "--i": i } as React.CSSProperties}>{children}</span>
);

// Tiga kata ranah di subjudul diberi warna ranahnya (sama dengan tab Program dan kelompok Prestasi).
const RANAH = ["text-[#8ef0d2]", "text-[#b4ccff]", "text-[#ffc2b0]"];
function SubRanah({ text }: { text: string }) {
  let k = 0;
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? <strong key={i} className={`font-semibold ${RANAH[k++ % 3]}`}>{part}</strong> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/*
  Hero = foto besar + dunia angkasa beranimasi (gabungan hero SD lama dan hero English Now):
  - Foto siswa asli memenuhi tinggi layar (latarnya dihapus: public/images/hero-siswa-cutout*.webp).
    Ganti foto: buat WebP/PNG siswa berlatar transparan, pangkas rapat di sekitar siswa, simpan dengan nama yang sama
    lalu sesuaikan aspect-[954/868] dengan ukuran barunya.
  - Di belakangnya langit senja-angkasa (HeroScene: bintang, nebula, bintang jatuh, roket meluncur dengan asap
    dari balik bahu siswa), planet bercincin, bulan, satelit melintas, astronot melayang, UFO yang sesekali mampir.
  - Bawah: tepi planet terang yang menyambung ke section Tentang (tanpa garis potong).
  - Akreditasi: chip kaca kecil di kanan bawah (seperti hero lama). Tanpa parallax kursor.
*/
function Accredited({ lang, short }: { lang: Lang; short: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-2xl bg-navy-900/35 py-1.5 pl-3 pr-3.5 ring-1 ring-white/30 backdrop-blur-xl">
      <span aria-hidden className="font-display text-[1.75rem] font-black leading-none text-gold-300">A</span>
      <div className="text-[12.5px] leading-tight">
        <p className="font-semibold">{short}</p>
        <CertificateDialog variant="link" lang={lang} />
      </div>
    </div>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const { hero } = getT(lang);
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate h-[100svh] min-h-[38rem] overflow-hidden text-white lg:max-h-[62rem] lg:min-h-[40rem]">
      <HeroScene />

      {/* Benda langit (di belakang foto) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Moon uid="hero-moon" className="bob absolute right-[8%] top-[13%] hidden w-10 opacity-90 sm:block sm:w-14 lg:hidden" style={{ "--dur": "9s", "--b": "-6px" } as React.CSSProperties} />
        <RingPlanet uid="hero-planet" className="bob absolute -right-[14%] top-[47%] w-[44vw] max-w-[34rem] opacity-95 sm:-right-[6%] sm:top-[30%] lg:top-[6%] lg:w-[30vw]" style={{ "--dur": "11s", "--b": "-10px", "--r": "-6deg" } as React.CSSProperties} />
        <div className="drift-x absolute left-0 top-[15%] hidden lg:block" style={{ "--dur": "70s", "--delay": "-20s" } as React.CSSProperties}>
          <Satellite uid="hero-sat" className="w-20 -rotate-12 opacity-90 lg:w-28" />
        </div>
        <Sparkle className="twinkle absolute left-[22%] top-[30%] w-4" color="#ffd96b" />
        <Sparkle className="twinkle absolute left-[56%] top-[44%] w-3 [animation-delay:1.3s]" color="#ffffff" />
        <Sparkle className="twinkle absolute right-[30%] top-[16%] w-5 [animation-delay:2.1s]" color="#ffffff" />
        {/* UFO mampir sebentar, lalu pergi */}
        <div className="ufo-visit absolute right-[22%] top-[14%] hidden lg:block">
          <UfoAlien uid="hero-ufo" beam className="w-36 xl:w-44" />
        </div>
        {/* Astronot melayang di sisi kiri atas */}
        <div className="absolute left-[4%] top-[15%] hidden lg:[@media(min-height:800px)]:block">
          <Astronaut uid="hero-astro" className="bob w-24 xl:w-32" style={{ "--dur": "7s", "--b": "-14px", "--r": "-10deg" } as React.CSSProperties} />
        </div>
      </div>

      {/* Foto siswa: besar, menempel di bawah, ditutup tepi planet */}
      <div className="rise-in pointer-events-none absolute bottom-0 left-1/2 z-0 aspect-[954/868] h-[min(50svh,86vw)] -translate-x-1/2 sm:h-[56svh] lg:left-auto lg:right-[1vw] lg:h-[min(76svh,40rem)] lg:translate-x-0 xl:-right-[1vw] xl:h-[min(82svh,50rem)] 2xl:right-[2vw]">
        <div aria-hidden className="absolute inset-x-[8%] bottom-0 top-[20%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_190_160/0.55),rgb(255_140_190/0.18)_60%,transparent)] blur-2xl" />
        <Image
          src="/images/hero-siswa-cutout.webp"
          alt={hero.alt}
          fill
          priority
          sizes="(min-width:1280px) 60vw, (min-width:1024px) 50vw, 94vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* Tepi planet: lengkung terang dengan atmosfer, warnanya = awal section Tentang */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[calc(100%-3.25rem)] z-[5] aspect-square w-[340vw] -translate-x-1/2 rounded-full bg-[#eef3ff] shadow-[0_-10px_40px_4px_rgb(164_192_255/0.65),0_-1px_0_1px_rgb(255_255_255/0.8)] sm:top-[calc(100%-4.25rem)] sm:w-[260vw]" />

      {/* Teks */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[88rem] flex-col px-5 pb-20 pt-28 sm:px-8 lg:justify-end lg:pb-28 lg:pt-32">
        <div className="max-w-[34rem] lg:max-w-[25rem] xl:max-w-[36rem]">
          <h1 id="hero-title" className="text-[clamp(2.5rem,1.4rem+4.2vw,4.9rem)] font-black leading-[0.98] tracking-[-0.025em] !text-white [text-shadow:0_4px_30px_rgb(14_20_66/0.45)]">
            <W i={0}>To</W> <W i={1}>Be</W> <W i={2}>The</W> <W i={3}>Finest</W>{" "}
            <W i={4}>School</W> <W i={5}>In</W> <W i={6}>The</W> <W i={7}>World</W>
          </h1>
          <p className="animate-fade-up mt-4 max-w-md text-[17px] leading-relaxed text-white/85 sm:text-lg" style={{ animationDelay: "750ms" }}>
            <SubRanah text={hero.sub} />
          </p>
          <div className="animate-fade-up mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: "900ms" }}>
            <Magnetic>
              <a href={spmb.href} className="btn-gold btn-lg group inline-flex items-center gap-2 rounded-full font-semibold">
                {hero.register}
                <ArrowRight size={18} aria-hidden className="transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href="#program" className="btn-lg hidden items-center rounded-full font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10 sm:inline-flex">
              {hero.explore}
            </a>
          </div>
          {/* Ponsel/tablet: akreditasi ikut alur teks supaya tidak menutupi foto */}
          <div className="animate-fade-up mt-5 lg:hidden" style={{ animationDelay: "1100ms" }}>
            <Accredited lang={lang} short={hero.accreditedShort} />
          </div>
        </div>
      </div>

      {/* Akreditasi: chip kaca kecil di kanan bawah. Tombol jeda animasi (WCAG 2.2.2) disembunyikan secara visual
          dan baru muncul saat difokus lewat keyboard (Tab); "kurangi gerakan" di sistem tetap menghentikan semua animasi. */}
      <div className="animate-fade-up absolute bottom-[4.4rem] right-4 z-10 flex items-center gap-2 sm:bottom-[5.4rem] sm:right-8 lg:right-10" style={{ animationDelay: "1100ms" }}>
        <div className="sr-only focus-within:not-sr-only">
          <MotionToggle target="hero" pauseLabel={hero.pauseMotion} playLabel={hero.playMotion} />
        </div>
        <div className="hidden lg:block">
          <Accredited lang={lang} short={hero.accreditedShort} />
        </div>
      </div>
    </section>
  );
}
