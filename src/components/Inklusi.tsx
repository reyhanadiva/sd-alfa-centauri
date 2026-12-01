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

// Program Pendidikan Inklusif (LSU): gelap dan ringkas. Judul jelas ini program, tiga poin layanan,
// lalu aktivitas pendampingan sebagai rasi bintang interaktif. Tanpa tombol, tanpa foto anak.
export function Inklusi({ lang }: { lang: Lang }) {
  const { inklusi: k } = getT(lang);
  return (
    <section
      id="inklusi"
      aria-labelledby="inklusi-title"
      className="relative isolate mt-10 overflow-x-clip bg-navy-900 text-white lg:mt-16"
    >
      <Curve edge="top" />
      <Curve edge="bottom" />
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Star className="absolute -right-10 top-10 size-64 rotate-12 text-white/[0.04]" />
        <div className="absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_44rem_24rem_at_50%_10rem,rgb(47_107_234/0.22)_0%,rgb(47_107_234/0.18)_45%,rgb(47_107_234/0.06)_75%,transparent_100%)]" />
      </div>

      <div className="flex flex-col items-center justify-center gap-8 py-16 text-center lg:gap-10 lg:py-16">
        <div className="px-5 sm:px-8">
          <p className="text-[15px] font-semibold text-brand-200">
            {k.badge}
          </p>
          <h2
            id="inklusi-title"
            className="mx-auto mt-3 max-w-5xl text-4xl font-medium leading-[1.05] !text-white sm:text-5xl lg:text-[3.75rem]"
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

        {/* Aktivitas pendampingan */}
        <div className="reveal w-full">
          <p className="mb-4 text-[14px] font-semibold tracking-wide text-white/80">
            {k.activitiesLabel}
          </p>
          <div className="px-5 sm:px-8 -mt-2"><Constellation items={k.activities} label={k.activitiesLabel} /></div>
        </div>
      </div>
    </section>
  );
}
