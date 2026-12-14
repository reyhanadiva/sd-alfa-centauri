import { ArrowUpRight } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { SnapRail } from "./SnapRail";
import { Words } from "./Words";
import { Sparkle } from "./space/Art";
import { Toy } from "./space/Toy";


// Berita: judul + pengantar + tautan "Semua berita" di satu baris; kartu pertama jadi sorotan
// (dua kolom, foto besar, kutipan), tiga lainnya kartu kertas hangat yang lebih ringkas.
// Isi masih mockup, lihat `berita` di site.ts.
const live = (href?: string): href is string => !!href && href !== "#";

export function Berita({ lang }: { lang: Lang }) {
  const berita = getT(lang).berita;
  return (
    <section
      id="berita"
      aria-labelledby="berita-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#fff8ec_55%,#fff4dc_100%)] px-5 py-16 sm:px-8 lg:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[4%] top-10 hidden lg:block">
          <Toy name="paper-plane" className="bob h-auto w-28" style={{ "--dur": "8s", "--b": "-10px", "--r": "-8deg" } as React.CSSProperties} />
        </div>
        <Sparkle className="twinkle absolute left-[44%] top-12 w-4" color="#ef3b36" />
        <svg className="absolute -right-40 top-16 hidden h-[30rem] w-[60rem] lg:block" viewBox="0 0 960 480" fill="none">
          <ellipse cx="480" cy="240" rx="470" ry="150" stroke="#ffb59e" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" transform="rotate(-8 480 240)" />
        </svg>
      </div>
      <div className="mx-auto w-full max-w-[78rem]">
        <div className="reveal flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 id="berita-title" className="h-section">
              <Words text={berita.title[0] + berita.title[1]} />
            </h2>
            <p className="mt-3 max-w-md text-[17px] text-navy-700">{berita.sub}</p>
          </div>
          {/* Tombol & kartu baru menjadi tautan bila alamatnya sudah ada (bukan "#"), supaya tidak melompat ke atas halaman */}
          {live(berita.allHref) && (
            <a href={berita.allHref} className="btn-md inline-flex items-center gap-2 rounded-full bg-navy-900 font-semibold text-white transition hover:bg-navy-700">
              {berita.all} <ArrowUpRight size={16} aria-hidden />
            </a>
          )}
        </div>

        <div className="mt-8 lg:mt-9">
        <SnapRail label={berita.aria} basis="80%" className="sm:grid sm:grid-cols-2 sm:items-stretch lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
          {berita.items.map((b, i) => {
            const feat = i === 0;
            const link = live(b.href);
            const Card = link ? "a" : "article";
            return (
              <div key={b.title} className={feat ? "sm:col-span-2 lg:col-span-1" : ""}>
                <Card
                  href={link ? b.href : undefined}
                  className={`group flex h-full flex-col rounded-[1.5rem] p-5 transition ${link ? "hover:-translate-y-1 hover:shadow-lift" : ""} ${feat ? "bg-navy-900 text-white" : "bg-paper"}`}
                >
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold">
                    <span className={feat ? "text-white" : "text-navy-900"}>{b.cat}</span>
                    <span aria-hidden className={feat ? "text-white/40" : "text-navy-900/30"}>·</span>
                    <span className={`whitespace-nowrap ${feat ? "text-white/80" : "text-navy-700"}`}>{b.date}</span>
                    {feat && <span className="ml-auto text-gold-300">{berita.featured}</span>}
                    {!feat && link && (
                      <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-white text-navy-900 transition group-hover:rotate-45 group-hover:bg-navy-900 group-hover:text-white">
                        <ArrowUpRight size={16} aria-hidden />
                      </span>
                    )}
                  </p>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3 className={`font-bold leading-snug ${feat ? "text-[1.5rem] !text-white lg:text-[1.6rem]" : "line-clamp-3 min-h-[4.2em] text-[1.05rem] xl:text-[1.12rem]"}`}>{b.title}</h3>
                    {feat && link && (
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full transition group-hover:rotate-45 bg-white text-navy-900`}>
                      <ArrowUpRight size={16} aria-hidden />
                    </span>
                    )}
                  </div>
                  {feat && <p className="mt-2 line-clamp-3 max-w-md text-[15px] leading-relaxed text-white/80">{b.excerpt}</p>}
                  <div className={`relative isolate overflow-hidden rounded-xl ${feat ? "mt-5 aspect-[16/10] lg:mt-auto" : "mt-4 min-h-[11rem] flex-1"}`}>
                    <Photo src={b.photo} alt="" label={berita.photoLabel} sizes="(min-width:1024px) 460px, 94vw" className={link ? "transition duration-700 group-hover:scale-105" : ""} />
                  </div>
                </Card>
              </div>
            );
          })}
        </SnapRail>
        </div>
      </div>
    </section>
  );
}
