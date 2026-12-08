import { getT, type Lang } from "@/lib/i18n";
import { Star } from "./Doodles";
import { Constellation } from "./Constellation";
import { Toy } from "./space/Toy";
import { ToyIcon } from "./space/ToyIcon";
import { Words } from "./Words";

// Tepi atas melengkung (bukan kotak) supaya peralihan antar section terasa mengalir.
function Curve() {
  return (
    <svg aria-hidden viewBox="0 0 1440 56" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-8 w-full -translate-y-[99%] text-[#2a9149] sm:h-14">
      <path d="M0 56 Q720 -24 1440 56 Z" fill="currentColor" />
    </svg>
  );
}

// Tepi bawah: dua lapis bukit rumput bergelombang (seperti mainan papan), menutup sedikit bagian atas section Guru.
function Hills() {
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full translate-y-[98%] sm:h-24">
      <path d="M0 0 H1440 V40 C1300 96 1160 104 1010 70 C860 36 760 30 610 66 C460 102 300 110 160 70 C100 54 50 44 0 46 Z" fill="#43b85c" />
      <path d="M0 0 H1440 V26 C1320 70 1180 76 1040 48 C900 20 780 18 640 46 C500 74 330 82 190 50 C120 34 60 26 0 28 Z" fill="#1f7a3a" />
    </svg>
  );
}

// Program Pendidikan Inklusif (LSSC): hijau rumput dan ringkas. Judul jelas ini program, tiga poin layanan,
// lalu aktivitas pendampingan sebagai rasi bintang interaktif. Tanpa tombol, tanpa foto anak.
export function Inklusi({ lang }: { lang: Lang }) {
  const { inklusi: k } = getT(lang);
  return (
    <section
      id="inklusi"
      aria-labelledby="inklusi-title"
      className="relative isolate z-10 overflow-x-clip text-white"
      style={{
        // hijau rumput mainan (tenang, "tumbuh"), teks putih tetap kontras >= 4.5:1
        background: "linear-gradient(180deg,#2a9149 0,#23843f 45%,#1f7a3a 100%)",
      }}
    >
      <Curve />
      <Hills />
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Star className="absolute -right-10 top-10 size-64 rotate-12 text-white/[0.04]" />
        {/* satu aksen: pot tunas berkuncup bintang (setiap anak tumbuh dengan caranya), bergoyang pelan, desktop saja */}
        <Toy name="pot-sprout" sizes="80px" className="bob absolute left-[7%] top-14 hidden h-auto w-16 lg:block xl:left-[10%] xl:w-20" style={{ "--dur": "9s", "--b": "-6px", "--r": "-3deg" } as React.CSSProperties} />
        <div className="dot-field absolute inset-0 opacity-20" />
        <div className="absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_44rem_24rem_at_50%_10rem,rgb(255_226_140/0.28)_0%,rgb(255_226_140/0.12)_50%,transparent_100%)]" />
      </div>

      <div className="flex flex-col items-center justify-center gap-8 pb-14 pt-16 text-center lg:gap-10 lg:pb-16 lg:pt-16">
        <div className="px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[14px] font-semibold text-white ring-1 ring-white/25">
            {k.badge}
          </p>
          <h2
            id="inklusi-title"
            className="h-section mx-auto mt-4 max-w-5xl !text-white"
          >
            <Words text={k.title[0] + k.title[1]} />
          </h2>
          <p className="mt-3 text-lg text-white/90 sm:text-xl">{k.sub}</p>
        </div>

        {/* Tiga poin layanan */}
        <ul className="reveal mx-auto grid w-full max-w-[72rem] gap-6 px-5 text-left sm:grid-cols-3 sm:gap-0 sm:px-8">
          {k.points.map((p, i) => (
            <li
              key={p.title}
              className={`flex items-start gap-3 sm:px-6 ${i > 0 ? "sm:border-l sm:border-white/15" : ""}`}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <ToyIcon name={p.icon} size={46} />
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-snug text-white">{p.title}</p>
                <p className="mt-0.5 text-[15px] leading-snug text-white/90">{p.desc}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Aktivitas pendampingan: judul jelas (h3 besar) + satu kalimat penjelas, lalu rasi bintang */}
        <div className="reveal w-full border-t border-white/10 pt-10 lg:pt-12">
          <div className="mx-auto max-w-2xl px-5 sm:px-8">
            <h3 id="kegiatan-title" className="text-[1.75rem] font-bold leading-tight !text-white sm:text-[2.25rem]">
              {k.activitiesLabel}
            </h3>
            <p className="mt-2 text-[16px] leading-relaxed text-white/90 sm:text-[17px]">
              <span className="hidden [@media(pointer:fine)]:inline">{k.activitiesSub}</span>
              <span className="[@media(pointer:fine)]:hidden">{k.activitiesSubTouch}</span>
            </p>
          </div>
          <div className="mt-2 px-5 sm:px-8"><Constellation items={k.activities} label={k.activitiesLabel} /></div>
        </div>
      </div>
    </section>
  );
}
