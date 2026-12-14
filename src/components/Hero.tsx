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
// Taqwa, Cerdas, Kreatif: teks biru tua (kontras aman di langit), warna ranah dibawa oleh coretan tangan di bawahnya.
// Tiap coretan sedikit berbeda (tidak seperti cetakan), berlapis putih tipis supaya tetap terlihat di langit biru, dan
// "tergambar" sekali dari kiri ke kanan setelah kalimat muncul (tanpa gerak bila "kurangi gerakan").
const SWOOSH = [
  { color: "#3fb158", d: "M2 8 C 25 12.5, 62 13, 88 7 C 95 5.2, 99.5 7.2, 95 9.4" },
  { color: "#2b8fe0", d: "M3 7 C 28 11.8, 60 12.8, 87 8 C 94 6.4, 99 8.4, 94.5 10.2" },
  { color: "#ff7a2b", d: "M2 9 C 24 13.2, 64 12.4, 89 6.6 C 96 5, 99.6 7.4, 95.2 9.6" },
];
function Swoosh({ k }: { k: number }) {
  const { color, d } = SWOOSH[k % 3];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 16"
      preserveAspectRatio="none"
      className="swoosh pointer-events-none absolute -bottom-[0.5em] -left-[4%] h-[0.72em] w-[108%] overflow-visible"
      style={{ "--d": `${1.05 + k * 0.2}s` } as React.CSSProperties}
    >
      <path d={d} fill="none" stroke="#fff" strokeOpacity={0.6} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 6 }} />
      <path d={d} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3.4 }} />
    </svg>
  );
}
// Ketiga kata selalu satu baris (tidak pernah "Kreatif" sendirian di baris kedua).
function SubRanah({ text }: { text: string }) {
  let k = 0;
  const cut = text.indexOf("**");
  const lead = cut < 0 ? text : text.slice(0, cut);
  const chips = cut < 0 ? "" : text.slice(cut);
  return (
    <>
      <span>{lead}</span>
      <span className="inline-block whitespace-nowrap pb-[0.3em]">
        {chips.split("**").map((part, i) =>
          i % 2 ? (
            <strong key={i} className="relative inline-block font-bold text-ink">
              {part}
              <Swoosh k={k++} />
            </strong>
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
  - Foto siswa asli (latarnya dihapus: public/images/hero-siswa-tawa-v4.webp, 3 siswa dari foto green screen
    "Kebutuhan Brosur" DSC09856, jarak antar-anak dirapatkan sedikit; v3 = sisa latar, gumpal lantai dan pantulan
    hijau dibersihkan, bagian buku/ransel yang ikut tembus diisi lagi dari foto asli). Ukurannya diatur kelas .hero-photo di globals.css:
    desktop setinggi ~78% hero tapi dibatasi ruang kosong di kanan judul; ponsel/tablet di bawah teks, dipusatkan.
    Ganti foto: buat WebP berlatar transparan, pangkas rapat, simpan dengan nama yang sama, lalu ubah --ar (lebar/tinggi).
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
    <section id="hero" aria-labelledby="hero-title" className="relative isolate h-[100svh] min-h-[max(38rem,calc(28.5rem+min(50svh,86vw)))] overflow-hidden sm:min-h-[max(38rem,calc(26rem+56svh))] text-navy-900 lg:max-h-[62rem] lg:min-h-[40rem]">
      <HeroScene />

      {/* Benda langit (di belakang foto) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* sinar matahari mainan: berkas lembut yang berputar sangat pelan di belakang foto */}
        <div className="absolute left-[58%] top-[62%] size-[150vmax] -translate-x-1/2 -translate-y-1/2 lg:left-[76%] lg:top-[48%]">
          <div className="spin size-full rounded-full opacity-60 [background:repeating-conic-gradient(from_0deg,rgb(255_255_255/0.28)_0deg_7deg,transparent_7deg_20deg)] [mask-image:radial-gradient(closest-side,black_8%,transparent_70%)]" style={{ "--dur": "200s" } as React.CSSProperties} />
        </div>
        {/* Satu planet jauh, setengah tertutup awan: bagian dari langit, bukan tempelan */}
        <Toy name="planet-orange" sizes="(min-width:1024px) 220px, 30vw" className="bob absolute -right-[6%] top-[44%] w-[30vw] max-w-[12rem] opacity-95 sm:-right-[2%] sm:top-[28%] lg:right-[2%] lg:top-[10%] lg:w-[7vw] lg:max-w-[8rem]" style={{ "--dur": "13s", "--b": "-8px", "--r": "-5deg" } as React.CSSProperties} />
        {/* Detail langit kecil di ruang kosong kiri atas (desktop yang cukup tinggi saja): balon udara jauh dan sekawanan
            burung. Di layar lebar tapi pendek (tablet mendatar, laptop kecil) ruang di atas judul habis, jadi disembunyikan
            supaya tidak menutupi judul. */}
        <div className="absolute left-[27%] top-[17%] hidden w-[3.4rem] xl:left-[30%] lg:[@media(min-height:760px)]:block">
          <Toy name="balloon" sizes="56px" className="bob h-auto w-full opacity-95" style={{ "--dur": "11s", "--b": "-12px", "--r": "2deg" } as React.CSSProperties} />
        </div>
        {/* dua burung terbang melintas pelan dari kiri ke tengah langit (30 dtk), sayap mengepak (sprite 6 frame),
            kecepatan kepak sedikit berbeda supaya tidak serempak */}
        <div className="bird-fly absolute left-[22%] top-[26%] hidden h-14 w-24 lg:[@media(min-height:760px)]:block">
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
      {/* data-ask-avoid: sapaan asisten menunggu sampai foto lewat, supaya tidak menutupi wajah siswa (terutama di HP) */}
      <div data-ask-avoid className="hero-photo rise-in pointer-events-none absolute bottom-0 z-0">
        <div aria-hidden className="absolute inset-x-[8%] bottom-0 top-[20%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_247_214/0.8),rgb(255_226_150/0.3)_60%,transparent)] blur-2xl" />
        <Image
          src="/images/hero-siswa-tawa-v4.webp"
          alt={hero.alt}
          fill
          preload
          sizes="(min-width:1024px) 62vw, 104vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* Deret awan: tepi bawah hero, warna depannya = awal section Tentang (putih) */}
      <CloudBank className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[5] h-[5.5rem] w-full sm:h-[7rem] lg:h-[8.5rem]" />

      {/* Teks */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[88rem] flex-col px-5 pb-20 pt-28 sm:px-8 lg:justify-end lg:pb-28 lg:pt-32">
        <div data-hero-copy className="max-w-[34rem] lg:max-w-[25rem] xl:max-w-[36rem]">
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
            {/* akreditasi di samping tombol daftar (semua ukuran): tanda kepercayaan dekat ajakan, tidak pernah menutupi
                foto siswa atau tertutup tombol asisten di layar pendek */}
            <Accredited lang={lang} short={hero.accreditedShort} />
          </div>
        </div>
      </div>

      {/* Tombol jeda animasi (WCAG 2.2.2) disembunyikan secara visual dan baru muncul saat difokus lewat keyboard (Tab);
          "kurangi gerakan" di sistem tetap menghentikan semua animasi. */}
      <div className="absolute bottom-[5.4rem] right-4 z-10 sm:right-8 lg:right-10">
        <div className="sr-only focus-within:not-sr-only">
          <MotionToggle target="hero" pauseLabel={hero.pauseMotion} playLabel={hero.playMotion} />
        </div>
      </div>
    </section>
  );
}
