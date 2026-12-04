import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { spmb } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { CertificateDialog } from "./CertificateDialog";
import { HeroScene } from "./hero/HeroScene";
import { Magnetic } from "./Magnetic";
import { MotionToggle } from "./MotionToggle";
import { CloudBank, Sparkle, ToyStar } from "./space/Art";
import { ALIEN_SEQ, Sprite, WAVE_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";

const W = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className="word" style={{ "--i": i } as React.CSSProperties}>{children}</span>
);

// Tiga kata ranah di subjudul jadi "keping mainan" berwarna ranahnya (sama dengan tab Program dan kelompok Prestasi).
const RANAH = ["text-taqwa-ink", "text-cerdas-ink", "text-kreatif-ink"];
function SubRanah({ text }: { text: string }) {
  let k = 0;
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className={`ml-1 inline-block rounded-full bg-white/90 px-2.5 py-0.5 font-semibold shadow-[0_3px_0_0_rgb(28_38_113/0.12)] ${RANAH[k++ % 3]}`}>{part}</strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/*
  Hero = foto besar + "langit siang mainan" beranimasi:
  - Foto siswa asli memenuhi tinggi layar (latarnya dihapus: public/images/hero-siswa-cutout*.webp).
    Ganti foto: buat WebP/PNG siswa berlatar transparan, pangkas rapat di sekitar siswa, simpan dengan nama yang sama
    lalu sesuaikan aspect-[954/868] dengan ukuran barunya.
  - Di belakangnya langit biru cerah (HeroScene: awan empuk hanyut, kilau, roket meluncur dengan asap putih
    dari balik bahu siswa), sinar matahari berputar pelan, planet mainan, bintang mainan, satelit, astronot, UFO.
  - Bawah: deret awan putih yang menyambung ke section Tentang (tanpa garis potong).
  - Akreditasi: chip kaca kecil di kanan bawah (seperti hero lama). Tanpa parallax kursor.
*/
function Accredited({ lang, short }: { lang: Lang; short: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white/80 py-1.5 pl-3 pr-3.5 text-navy-900 shadow-[0_6px_0_0_rgb(28_38_113/0.08),0_14px_30px_-16px_rgb(28_38_113/0.4)] ring-1 ring-white backdrop-blur-xl">
      <span aria-hidden className="font-display text-[1.75rem] font-black leading-none text-toy-red">A</span>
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
    <section id="hero" aria-labelledby="hero-title" className="relative isolate h-[100svh] min-h-[38rem] overflow-hidden text-navy-900 lg:max-h-[62rem] lg:min-h-[40rem]">
      <HeroScene />

      {/* Benda langit (di belakang foto) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* sinar matahari mainan: berkas lembut yang berputar sangat pelan di belakang foto */}
        <div className="absolute left-[58%] top-[62%] size-[150vmax] -translate-x-1/2 -translate-y-1/2 lg:left-[76%] lg:top-[48%]">
          <div className="spin size-full rounded-full opacity-60 [background:repeating-conic-gradient(from_0deg,rgb(255_255_255/0.28)_0deg_7deg,transparent_7deg_20deg)] [mask-image:radial-gradient(closest-side,black_8%,transparent_70%)]" style={{ "--dur": "200s" } as React.CSSProperties} />
        </div>
        <Toy name="planet-orange" sizes="(min-width:1024px) 300px, 40vw" className="bob absolute -right-[8%] top-[47%] w-[38vw] max-w-[16rem] sm:-right-[3%] sm:top-[30%] lg:right-[3%] lg:top-[9%] lg:w-[19vw] lg:max-w-[19rem]" style={{ "--dur": "11s", "--b": "-10px", "--r": "-6deg" } as React.CSSProperties} />
        <Toy name="planet-blue" sizes="112px" className="bob absolute left-[18%] top-[12%] hidden w-16 lg:block xl:w-20" style={{ "--dur": "9s", "--b": "-8px", "--r": "10deg", "--delay": "-3s" } as React.CSSProperties} />
        <Toy name="star" sizes="80px" className="bob absolute right-[34%] top-[12%] hidden w-12 sm:block lg:right-auto lg:left-[30%] lg:top-[33%] lg:w-14" style={{ "--dur": "6s", "--b": "-10px", "--r": "14deg" } as React.CSSProperties} />
        <ToyStar uid="hero-star2" color="red" className="bob absolute left-[3%] top-[36%] hidden w-8 lg:[@media(min-height:760px)]:block" style={{ "--dur": "7s", "--b": "-8px", "--r": "-12deg", "--delay": "-2s" } as React.CSSProperties} />
        <div className="drift-x absolute left-0 top-[15%] hidden lg:block" style={{ "--dur": "70s", "--delay": "-20s" } as React.CSSProperties}>
          <Toy name="satellite" sizes="140px" className="w-20 -rotate-12 lg:w-28" />
        </div>
        <Sparkle className="twinkle absolute left-[22%] top-[30%] w-4" color="#ffffff" />
        <Sparkle className="twinkle absolute left-[56%] top-[44%] w-3 [animation-delay:1.3s]" color="#fff6c8" />
        <Sparkle className="twinkle absolute right-[30%] top-[16%] w-5 [animation-delay:2.1s]" color="#ffffff" />
        {/* UFO mampir sebentar, lalu pergi */}
        <div className="ufo-visit absolute left-[37%] top-[8%] hidden lg:block">
          <div className="relative w-32 xl:w-40">
            <div className="ufo-beam absolute left-1/2 top-[80%] h-24 w-[70%] -translate-x-1/2 bg-[linear-gradient(180deg,rgb(255_243_196/0.85),rgb(255_243_196/0))] [clip-path:polygon(28%_0,72%_0,100%_100%,0_100%)]" />
            <Sprite src="/sprites/alien.webp" frames={8} w={298} h={260} seq={ALIEN_SEQ} className="relative w-full drop-shadow-[0_14px_18px_rgba(20,70,140,0.25)]" />
          </div>
        </div>
        {/* Astronot melayang di sisi kiri atas */}
        <div className="absolute left-[4%] top-[15%] hidden lg:[@media(min-height:800px)]:block">
          <div className="bob w-20 xl:w-24" style={{ "--dur": "7s", "--b": "-14px", "--r": "-6deg" } as React.CSSProperties}>
            <Sprite src="/sprites/astronaut-wave.webp" frames={6} w={207} h={300} seq={WAVE_SEQ} className="w-full drop-shadow-[0_14px_18px_rgba(20,70,140,0.25)]" />
          </div>
        </div>
      </div>

      {/* Foto siswa: besar, menempel di bawah, ditutup tepi planet */}
      <div className="rise-in pointer-events-none absolute bottom-0 left-1/2 z-0 aspect-[954/868] h-[min(50svh,86vw)] -translate-x-1/2 sm:h-[56svh] lg:left-auto lg:right-[1vw] lg:h-[min(76svh,40rem)] lg:translate-x-0 xl:-right-[1vw] xl:h-[min(82svh,50rem)] 2xl:right-[2vw]">
        <div aria-hidden className="absolute inset-x-[8%] bottom-0 top-[20%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_247_214/0.8),rgb(255_226_150/0.3)_60%,transparent)] blur-2xl" />
        <Image
          src="/images/hero-siswa-cutout.webp"
          alt={hero.alt}
          fill
          priority
          sizes="(min-width:1280px) 60vw, (min-width:1024px) 50vw, 94vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* Deret awan: tepi bawah hero, warna depannya = awal section Tentang (putih) */}
      <CloudBank className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[5] h-[5.5rem] w-full sm:h-[7rem] lg:h-[8.5rem]" />

      {/* Teks */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[88rem] flex-col px-5 pb-20 pt-28 sm:px-8 lg:justify-end lg:pb-28 lg:pt-32">
        <div className="max-w-[34rem] lg:max-w-[25rem] xl:max-w-[36rem]">
          <h1 id="hero-title" className="text-[clamp(2.5rem,1.4rem+4.2vw,4.9rem)] font-black leading-[0.98] tracking-[-0.025em] !text-ink [text-shadow:0_3px_0_rgb(255_255_255/0.45),0_10px_40px_rgb(255_255_255/0.35)]">
            <W i={0}>To</W> <W i={1}>Be</W> <W i={2}>The</W> <W i={3}>Finest</W>{" "}
            <W i={4}>School</W> <W i={5}>In</W> <W i={6}>The</W> <W i={7}>World</W>
          </h1>
          <p className="animate-fade-up mt-4 max-w-md text-[17px] leading-relaxed text-navy-800 sm:text-lg" style={{ animationDelay: "750ms" }}>
            <SubRanah text={hero.sub} />
          </p>
          <div className="animate-fade-up mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: "900ms" }}>
            <Magnetic>
              <a href={spmb.href} className="btn-gold btn-lg group inline-flex items-center gap-2 rounded-full font-semibold">
                {hero.register}
                <ArrowRight size={18} aria-hidden className="transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href="#program" className="btn-lg hidden items-center rounded-full bg-white/70 font-semibold text-navy-900 ring-1 ring-white transition hover:bg-white sm:inline-flex">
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
