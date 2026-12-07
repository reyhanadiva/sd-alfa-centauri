import { getT, type Lang } from "@/lib/i18n";
import { CountUp } from "./CountUp";
import { Sparkle } from "./space/Art";
import { Sprite, STAR_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";
import { Words } from "./Words";

// Prestasi (tata letak versi lama yang disukai): angka total besar di panel kiri, kelompok di kanan.
// Kelompok kini per ranah: Taqwa (lomba keagamaan), Cerdas (akademik, OSN), Kreatif (seni & olahraga, FLS2N, O2SN),
// dengan warna ranah yang sama seperti tab Program. Angka `null` tampil "XX"/"XX+" (belum ada data). Isian masih contoh.
const TONE = {
  taqwa: { card: "bg-[linear-gradient(160deg,#e8f8eb,#ffffff_70%)] ring-[#c8ecd0] shadow-[0_6px_0_0_#c8ecd0]", planet: "radial-gradient(circle at 32% 28%, #e2f8e6, #43b85c 55%, #1f7a3a)", chip: "bg-taqwa-soft text-taqwa-ink", num: "text-taqwa-ink" },
  cerdas: { card: "bg-[linear-gradient(160deg,#e6f5ff,#ffffff_70%)] ring-[#c7e7fb] shadow-[0_6px_0_0_#c7e7fb]", planet: "radial-gradient(circle at 32% 28%, #d9f1ff, #48b9f2 55%, #1666b8)", chip: "bg-cerdas-soft text-cerdas-ink", num: "text-cerdas-ink" },
  kreatif: { card: "bg-[linear-gradient(160deg,#fff1e3,#ffffff_70%)] ring-[#ffdcbf] shadow-[0_6px_0_0_#ffdcbf]", planet: "radial-gradient(circle at 32% 28%, #ffd9b0, #ff8a3d 55%, #b5501a)", chip: "bg-kreatif-soft text-kreatif-ink", num: "text-kreatif-ink" },
} as const;

export function Prestasi({ lang }: { lang: Lang }) {
  const { prestasi } = getT(lang);
  return (
    <section id="prestasi" aria-labelledby="prestasi-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff9ec_0%,#fff6e2_100%)] px-5 pb-20 pt-10 sm:px-8 lg:pb-24 lg:pt-12">
      <div className="relative mx-auto w-full max-w-[78rem]">
        {/* bintang mainan berkedip (sprite ChatGPT Tahap 7) */}
        <div aria-hidden className="pointer-events-none absolute -top-2 right-[4%] hidden w-20 sm:block lg:w-24">
          <div className="bob" style={{ "--dur": "6s", "--b": "-8px", "--r": "-5deg" } as React.CSSProperties}>
            <Sprite src="/sprites/star.webp" frames={6} w={208} h={201} seq={STAR_SEQ} className="w-full" />
          </div>
        </div>
        <h2 id="prestasi-title" className="h-section">
          <Words text={prestasi.title} />
        </h2>
        <p className="mt-3 max-w-xl text-[17px] text-navy-700">{prestasi.sub}</p>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto]">
          {/* Panel total: angka besar */}
          <div className="reveal relative isolate flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#ffd75e,#ffc83a_50%,#ffb81f)] p-7 text-navy-900 shadow-[0_8px_0_0_#d99a00,0_30px_50px_-30px_rgb(217_154_0/0.9)] lg:row-span-2 lg:min-h-0 lg:p-8">
            <div aria-hidden className="dot-field absolute inset-0 -z-10 opacity-30" />
            <div aria-hidden className="absolute -right-10 -top-10 -z-10 size-64 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.55),transparent_65%)]" />
            <Toy name="trophy" className="bob absolute right-6 top-6 w-24 lg:w-28 h-auto" style={{ "--dur": "6s", "--b": "-8px", "--r": "6deg" } as React.CSSProperties} />
            <div aria-hidden className="absolute right-[40%] top-8 w-9 rotate-[25deg]"><Toy name="rocket" className="w-full h-auto" /></div>
            <Sparkle className="twinkle absolute left-[48%] top-[42%] w-4" color="#ffffff" />
            <p className="text-[16px] font-semibold text-navy-900">{prestasi.totalTitle}</p>
            <div className="mt-16">
              <p className="font-display text-[clamp(5rem,13vw,8.5rem)] font-black leading-[0.9] tracking-[-0.05em] text-ink [text-shadow:0_5px_0_rgb(255_255_255/0.45)]">
                {typeof prestasi.total === "number" ? <CountUp to={prestasi.total} suffix="+" /> : "XX+"}
              </p>
              <p className="mt-3 max-w-xs text-[16px] font-medium leading-snug text-navy-900">{prestasi.totalLabel.replace("{y}", String(prestasi.since))}</p>
            </div>
          </div>

          {/* Kelompok per ranah: Taqwa & Cerdas di atas, Kreatif melebar di bawah */}
          {prestasi.groups.map((g, i) => {
            const t = TONE[g.tone];
            return (
              <article key={g.key} className={`reveal relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-6 ring-1 sm:p-7 ${t.card} ${i === 2 ? "lg:col-span-2" : ""}`}>
                <span aria-hidden className="absolute -bottom-14 -right-14 -z-10 size-40 rounded-full opacity-15" style={{ background: t.planet }} />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="size-10 shrink-0 rounded-full shadow-[inset_-3px_-4px_8px_rgb(9_13_48/0.35)]" style={{ background: t.planet }} />
                    <div>
                      <h3 className="text-[1.7rem] font-black leading-none">{g.key}</h3>
                      <p className="mt-1.5 text-[14px] leading-snug text-navy-700">{g.scope}</p>
                    </div>
                  </div>
                  <p className={`shrink-0 font-display text-[2.6rem] font-black leading-none tracking-[-0.04em] ${t.num}`}>{g.count ?? "XX"}</p>
                </div>
                <ul className={`mt-6 grid gap-3 ${i === 2 ? "sm:grid-cols-3 sm:gap-4" : ""}`}>
                  {g.items.map(([rank, text]) => (
                    <li key={text} className="flex flex-col items-start gap-1.5 text-[14.5px] leading-snug text-navy-800">
                      <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${t.chip}`}>{rank}</span>
                      {text}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
