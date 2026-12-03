import { getT, type Lang } from "@/lib/i18n";
import { CountUp } from "./CountUp";
import { Words } from "./Words";

// Prestasi dikelompokkan per ranah: Taqwa (lomba keagamaan), Cerdas (akademik, OSN), Kreatif (seni & olahraga, FLS2N, O2SN).
// Warna kelompok = warna ranah di tab Program. Angka `null` tampil "XX" (belum ada data). Isian masih contoh.
const TONE = {
  taqwa: { planet: "radial-gradient(circle at 32% 28%, #c9f5e7, #2fb894 55%, #0f5c48)", chip: "bg-taqwa-soft text-taqwa-ink", bar: "bg-taqwa" },
  cerdas: { planet: "radial-gradient(circle at 32% 28%, #d6e3ff, #4884fe 55%, #1a2160)", chip: "bg-cerdas-soft text-cerdas-ink", bar: "bg-cerdas" },
  kreatif: { planet: "radial-gradient(circle at 32% 28%, #ffe1d8, #ff8a6b 55%, #7a2f3c)", chip: "bg-kreatif-soft text-kreatif-ink", bar: "bg-kreatif" },
} as const;

export function Prestasi({ lang }: { lang: Lang }) {
  const { prestasi } = getT(lang);
  return (
    <section id="prestasi" aria-labelledby="prestasi-title" className="bg-paper px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[78rem]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div className="max-w-xl">
            <h2 id="prestasi-title" className="h-section">
              <Words text={prestasi.title} />
            </h2>
            <p className="mt-3 text-[17px] text-navy-700">{prestasi.sub}</p>
          </div>
          <p className="flex items-baseline gap-3">
            <span className="font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.05em] text-navy-900 sm:text-[4rem]">
              {typeof prestasi.total === "number" ? <CountUp to={prestasi.total} suffix="+" /> : "XX+"}
            </span>
            <span className="max-w-[9rem] text-[14px] leading-snug text-navy-700">{prestasi.totalLabel.replace("{y}", String(prestasi.since))}</span>
          </p>
        </div>

        <ul aria-label={prestasi.aria} className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3">
          {prestasi.groups.map((g) => {
            const t = TONE[g.tone];
            return (
              <li key={g.key} className="reveal relative flex flex-col overflow-hidden rounded-[1.5rem] bg-white p-6 ring-1 ring-paper-line sm:p-7">
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${t.bar}`} />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="size-9 shrink-0 rounded-full shadow-[inset_-3px_-4px_8px_rgb(9_13_48/0.35)]" style={{ background: t.planet }} />
                    <div>
                      <h3 className="text-[1.6rem] font-bold leading-none tracking-[-0.03em]">{g.key}</h3>
                      <p className="mt-1.5 text-[14px] leading-snug text-navy-700">{g.scope}</p>
                    </div>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block font-display text-[2rem] font-bold leading-none tracking-[-0.04em] text-navy-900">{g.count ?? "XX"}</span>
                    <span className="text-[12.5px] text-navy-700">{prestasi.countLabel}</span>
                  </p>
                </div>
                <ul className="mt-6 space-y-3 border-t border-paper-line pt-5">
                  {g.items.map(([rank, text]) => (
                    <li key={text} className="flex flex-col items-start gap-1.5 text-[14.5px] leading-snug text-navy-800">
                      <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${t.chip}`}>{rank}</span>
                      {text}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
