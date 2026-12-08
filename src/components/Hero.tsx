import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { spmb } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { CertificateDialog } from "./CertificateDialog";
import { HeroScene } from "./hero/HeroScene";
import { Magnetic } from "./Magnetic";
import { MotionToggle } from "./MotionToggle";
import { CloudBank, Sparkle } from "./space/Art";
import { Toy } from "./space/Toy";
import { Sprite } from "./space/Sprite";

const W = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className="word" style={{ "--i": i } as React.CSSProperties}>{children}</span>
);

// Tiga kata ranah di subjudul jadi "keping mainan" berwarna ranahnya (sama dengan tab Program dan kelompok Prestasi).
const RANAH = ["text-taqwa-ink", "text-cerdas-ink", "text-kreatif-ink"];
// Ketiga keping selalu satu baris (tidak pernah "Kreatif" sendirian di baris kedua).
function SubRanah({ text }: { text: string }) {
  let k = 0;
  const cut = text.indexOf("**");
  const lead = cut < 0 ? text : text.slice(0, cut);
  const chips = cut < 0 ? "" : text.slice(cut);
  return (
    <>
      <span>{lead}</span>
      <span className="inline-block whitespace-nowrap">
        {chips.split("**").map((part, i) =>
          i % 2 ? (
            <strong key={i} className={`${k === 0 ? "" : "ml-1"} inline-block rounded-full bg-white/90 px-2.5 py-0.5 font-semibold shadow-[0_3px_0_0_rgb(28_38_113/0.12)] ${RANAH[k++ % 3]}`}>{part}</strong>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </span>
    </>
  );
}

/*
  Hero = foto besar + "langit siang mainan" beranimasi:
  - Foto siswa asli memenuhi tinggi layar (latarnya dihapus: public/images/hero-siswa-cutout*.webp).
    Ganti foto: buat WebP/PNG siswa berlatar transparan, pangkas rapat di sekitar siswa, simpan dengan nama yang sama
    lalu sesuaikan aspect-[954/868] dengan ukuran barunya.
  - Di belakangnya SATU dunia langit siang (HeroScene: awan empuk hanyut, kilau, satu roket meluncur dengan asap
    putih dari balik bahu siswa), sinar matahari berputar pelan, satu planet jauh, kilau kecil, dan (desktop)
    balon udara jauh + sekawanan burung di ruang kosong kiri atas. Sengaja tidak ramai
    (masukan Des 2026: detail boleh banyak tapi kecil dan menyatu, seperti hero English Now).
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
        {/* Satu planet jauh, setengah tertutup awan: bagian dari langit, bukan tempelan */}
        <Toy name="planet-orange" sizes="(min-width:1024px) 220px, 30vw" className="bob absolute -right-[6%] top-[44%] w-[30vw] max-w-[12rem] opacity-95 sm:-right-[2%] sm:top-[28%] lg:right-[6%] lg:top-[11%] lg:w-[13vw] lg:max-w-[14rem]" style={{ "--dur": "13s", "--b": "-8px", "--r": "-5deg" } as React.CSSProperties} />
        {/* Detail langit kecil di ruang kosong kiri atas (desktop saja): balon udara jauh dan sekawanan burung */}
        <div className="absolute left-[27%] top-[17%] hidden w-[3.4rem] lg:block xl:left-[30%]">
          <Toy name="balloon" sizes="56px" className="bob h-auto w-full opacity-95" style={{ "--dur": "11s", "--b": "-12px", "--r": "2deg" } as React.CSSProperties} />
        </div>
        {/* dua burung terbang melintas pelan dari kiri ke tengah langit (30 dtk), sayap mengepak (sprite 6 frame),
            kecepatan kepak sedikit berbeda supaya tidak serempak */}
        <div className="bird-fly absolute left-[22%] top-[26%] hidden h-14 w-24 lg:block">
          <div className="bob absolute bottom-0 right-0 w-12" style={{ "--dur": "5s", "--b": "-10px" } as React.CSSProperties}>
            <Sprite src="/sprites/bird-flap.webp" frames={6} w={149} h={120} fps={12} className="w-full" />
          </div>
          <div className="bob absolute left-0 top-0 w-9" style={{ "--dur": "6s", "--b": "-8px", "--delay": "-2s" } as React.CSSProperties}>
            <Sprite src="/sprites/bird-flap-yellow.webp" frames={6} w={151} h={120} fps={10} className="w-full" style={{ animationDelay: "-0.2s" }} />
          </div>
        </div>
        {/* Kilau kecil: detail halus, tidak bersaing dengan judul */}
        <Sparkle className="twinkle absolute left-[22%] top-[24%] w-3.5" color="#ffffff" />
        <Sparkle className="twinkle absolute left-[48%] top-[16%] hidden w-3 [animation-delay:1.3s] lg:block" color="#fff6c8" />
        <Sparkle className="twinkle absolute right-[30%] top-[9%] w-4 [animation-delay:2.1s]" color="#ffffff" />
        <Sparkle className="twinkle absolute left-[8%] top-[62%] hidden w-3 [animation-delay:0.6s] lg:block" color="#ffffff" />
      </div>

      {/* Foto siswa: besar, menempel di bawah, ditutup tepi planet */}
      <div className="rise-in pointer-events-none absolute bottom-0 left-1/2 z-0 aspect-[954/868] h-[min(50svh,86vw)] -translate-x-1/2 sm:h-[56svh] lg:left-auto lg:right-[1vw] lg:h-[min(76svh,40rem)] lg:translate-x-0 xl:-right-[1vw] xl:h-[min(82svh,50rem)] 2xl:right-[2vw]">
        <div aria-hidden className="absolute inset-x-[8%] bottom-0 top-[20%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_247_214/0.8),rgb(255_226_150/0.3)_60%,transparent)] blur-2xl" />
        <Image
          src="/images/hero-siswa-cutout.webp"
          alt={hero.alt}
          fill
          preload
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
          <p className="animate-fade-up mt-4 max-w-xl text-[17px] leading-relaxed text-navy-800 sm:text-lg" style={{ animationDelay: "750ms" }}>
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
