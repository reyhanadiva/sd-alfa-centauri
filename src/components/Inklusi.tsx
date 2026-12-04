import { getT, type Lang } from "@/lib/i18n";
import { Star } from "./Doodles";
import { Constellation } from "./Constellation";
import { Icon } from "./icons";
import { Words } from "./Words";

// Tepi atas/bawah melengkung (bukan kotak) supaya peralihan antar section terasa mengalir.
function Curve({ edge }: { edge: "top" | "bottom" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 h-8 w-full text-navy-900 sm:h-14 ${
        edge === "top" ? "top-0 -translate-y-[99%]" : "bottom-0 translate-y-[99%] rotate-180"
      }`}
    >
      <path d="M0 56 Q720 -24 1440 56 Z" fill="currentColor" />
    </svg>
  );
}

// Program Pendidikan Inklusif (LSSC): gelap dan ringkas. Judul jelas ini program, tiga poin layanan,
// lalu aktivitas pendampingan sebagai rasi bintang interaktif. Tanpa tombol, tanpa foto anak.
export function Inklusi({ lang }: { lang: Lang }) {
  const { inklusi: k } = getT(lang);
  return (
    <section
      id="inklusi"
      aria-labelledby="inklusi-title"
      className="relative isolate z-10 overflow-x-clip text-white"
      style={{
        // malam LSSC memudar jadi fajar lila: menyambung mulus ke latar Guru & staf (#f4f0ff)
        background:
          "linear-gradient(180deg,#0e1442 0,#0e1442 calc(100% - 17rem),#1d2268 calc(100% - 13rem),#4b3f9e calc(100% - 9rem),#9d8fdc calc(100% - 5rem),#ddd4f7 calc(100% - 2rem),#f4f0ff 100%)",
      }}
    >
      <Curve edge="top" />
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Star className="absolute -right-10 top-10 size-64 rotate-12 text-white/[0.04]" />
        <div className="star-field absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_calc(100%-18rem),transparent_calc(100%-6rem))]" />
        {/* jejak orbit tipis di zona fajar */}
        <svg className="absolute inset-x-0 bottom-0 h-56 w-full" viewBox="0 0 1440 224" preserveAspectRatio="none" fill="none">
          <path d="M-40 180 C 360 60, 1080 60, 1480 180" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d="M-40 214 C 420 120, 1020 120, 1480 214" stroke="white" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_44rem_24rem_at_50%_10rem,rgb(47_107_234/0.22)_0%,rgb(47_107_234/0.18)_45%,rgb(47_107_234/0.06)_75%,transparent_100%)]" />
      </div>

      <div className="flex flex-col items-center justify-center gap-8 pb-60 pt-16 text-center lg:gap-10 lg:pb-64 lg:pt-16">
        <div className="px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[14px] font-semibold text-brand-200 ring-1 ring-white/15">
            {k.badge}
          </p>
          <h2
            id="inklusi-title"
            className="h-section mx-auto mt-4 max-w-5xl !text-white"
          >
            <Words text={k.title[0] + k.title[1]} />
          </h2>
          <p className="mt-3 text-lg text-white/80 sm:text-xl">{k.sub}</p>
        </div>

        {/* Tiga poin layanan */}
        <ul className="reveal mx-auto grid w-full max-w-[72rem] gap-6 px-5 text-left sm:grid-cols-3 sm:gap-0 sm:px-8">
          {k.points.map((p, i) => (
            <li
              key={p.title}
              className={`flex items-start gap-3 sm:px-6 ${i > 0 ? "sm:border-l sm:border-white/15" : ""}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-500/25 text-brand-200 ring-1 ring-brand-300/30">
                <Icon name={p.icon} size={20} />
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-snug text-white">{p.title}</p>
                <p className="mt-0.5 text-[15px] leading-snug text-white/80">{p.desc}</p>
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
            <p className="mt-2 text-[16px] leading-relaxed text-white/75 sm:text-[17px]">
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
