import { ArrowRight } from "lucide-react";
import { spmb } from "@/lib/site";
import { CertificateDialog } from "./CertificateDialog";
import { getT, type Lang } from "@/lib/i18n";
import { Magnetic } from "./Magnetic";
import { MotionToggle } from "./MotionToggle";
import { Orrery } from "./Orrery";
import { PointerSky } from "./PointerSky";
import { ShootingStars, StarDust, Twinkles } from "./Sky";

const W = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className="word" style={{ "--i": i } as React.CSSProperties}>{children}</span>
);

// Tiga kata ranah di subjudul diberi warna ranahnya (sama dengan tab Program dan kelompok Prestasi).
const RANAH = ["text-[#7ee6c8]", "text-[#a9c4ff]", "text-[#ffb7a3]"];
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

// Hero "langit malam": tagline sekolah di kiri, orrery (foto siswa dikitari planet) di kanan.
// Bawah hero melengkung seperti tepi planet bercahaya: halaman di bawahnya adalah "permukaan planet".
// Gerak: kata naik bergiliran, cincin digambar, planet mengorbit, bintang berkedip & sesekali bintang jatuh,
// lapisan bergeser mengikuti kursor. Semua berhenti saat "reduce motion" dan dijeda saat hero keluar layar.
export function Hero({ lang }: { lang: Lang }) {
  const { hero } = getT(lang);
  return (
    <PointerSky
      as="section"
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-900 text-white"
    >
      {/* Langit: gradasi nila, debu bintang, bintang berkedip, bintang jatuh */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_72%_42%,#2a347e_0%,#18205c_42%,#0e1442_78%)]" />
        <div className="depth absolute -inset-8" style={{ "--depth": "-8px" } as React.CSSProperties}><StarDust /></div>
        <div className="depth absolute -inset-8" style={{ "--depth": "-18px" } as React.CSSProperties}><Twinkles color="text-white/80" /></div>
        <ShootingStars />
      </div>

      <div className="mx-auto grid min-h-[100svh] w-full max-w-[84rem] items-center gap-6 px-5 pb-28 pt-24 sm:px-8 lg:min-h-[min(100svh,58rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-4 lg:pb-32 lg:pt-28">
        {/* Teks */}
        <div className="order-2 lg:order-1">
          <h1
            id="hero-title"
            className="text-[clamp(2.75rem,1.2rem+5.2vw,5.9rem)] font-extrabold leading-[0.95] tracking-[-0.038em] !text-white"
          >
            <W i={0}>To</W> <W i={1}>Be</W> <W i={2}>The</W>
            <br />
            <W i={3}>Finest</W> <W i={4}>School</W>
            <br />
            <W i={5}>In</W> <W i={6}>The</W> <W i={7}>World</W>
          </h1>
          <p className="animate-fade-up mt-5 max-w-[30rem] text-[17px] leading-relaxed text-white/80 sm:text-xl" style={{ animationDelay: "750ms" }}>
            <SubRanah text={hero.sub} />
          </p>
          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "900ms" }}>
            <Magnetic>
              <a href={spmb.href} className="btn-gold btn-lg group inline-flex items-center gap-2 rounded-full font-semibold">
                {hero.register}
                <ArrowRight size={18} aria-hidden className="transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href="#program" className="btn-lg inline-flex items-center rounded-full font-semibold text-white ring-1 ring-white/35 transition hover:bg-white/10">
              {hero.explore}
            </a>
          </div>
          <div className="animate-fade-up mt-8 inline-flex items-center gap-3 rounded-2xl bg-white/[0.08] py-2.5 pl-3 pr-4 ring-1 ring-white/15 backdrop-blur" style={{ animationDelay: "1050ms" }}>
            <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-gold-400 font-display text-2xl font-extrabold text-navy-900">A</span>
            <div className="text-[14px] leading-snug">
              <p className="font-semibold">{hero.accredited}</p>
              <CertificateDialog variant="link" lang={lang} />
            </div>
          </div>
        </div>

        {/* Orrery */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <Orrery
            src="/images/siswa-olahraga.jpg"
            alt={hero.alt}
            className="w-[min(82vw,24rem)] sm:w-[min(70vw,30rem)] lg:w-[min(100%,calc(100svh-9rem),40rem)]"
          />
        </div>
      </div>

      {/* Jeda animasi berulang (WCAG 2.2.2) */}
      <div className="absolute bottom-24 right-5 z-10 sm:right-8 lg:bottom-28">
        <MotionToggle target="hero" pauseLabel={hero.pauseMotion} playLabel={hero.playMotion} />
      </div>

      {/* Tepi planet: lengkung putih dengan atmosfer biru, menyambung ke section berikutnya */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[calc(100%-4.5rem)] aspect-square w-[320vw] -translate-x-1/2 rounded-full bg-white shadow-[0_-14px_50px_6px_rgb(111_157_255/0.55),0_-2px_0_1px_rgb(164_192_255/0.6)] sm:top-[calc(100%-5.5rem)] sm:w-[240vw]" />
    </PointerSky>
  );
}
