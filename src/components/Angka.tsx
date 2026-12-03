import { yearsActive } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { CertificateDialog } from "./CertificateDialog";
import { CountUp } from "./CountUp";
import { PointerSky } from "./PointerSky";
import { Words } from "./Words";

// Pengganti "Mengapa memilih": hanya angka, di dalam "jendela angkasa".
// Kiri: satu cincin orbit untuk setiap tahun sejak 2009; Bumi mengitari cincin terluar. Angka tahun di pusat (Matahari).
// Kanan: angka sekolah lain. `n: null` = belum ada data → "XX+" (lihat `angka` di content/*.ts).

function YearOrbits({ years, label }: { years: number; label: string }) {
  const rings = Array.from({ length: years }, (_, i) => i);
  const r0 = 19;
  const step = (49 - r0) / Math.max(1, years - 1);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] lg:max-w-[26rem]">
      <div aria-hidden className="breathe absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgb(255_201_60/0.55),rgb(255_201_60/0.12)_55%,transparent_72%)] blur-md" />
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
        {rings.map((i) => (
          <circle
            key={i}
            cx="50" cy="50" r={r0 + i * step}
            fill="none"
            pathLength={1}
            strokeWidth={i === years - 1 ? 0.32 : 0.2}
            className="ring-draw stroke-[#a9c4ff]"
            style={{ opacity: 0.12 + (i / years) * 0.5, "--delay": `${0.04 * i}s` } as React.CSSProperties}
          />
        ))}
      </svg>
      {/* Bumi di cincin terluar */}
      <div aria-hidden className="spin absolute inset-[1%]" style={{ "--dur": "14s" } as React.CSSProperties}>
        <span className="absolute left-1/2 top-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_32%_28%,#bfe3ff,#3d86f5_55%,#18205c)] shadow-[0_0_14px_rgb(111_157_255/0.9)] sm:size-4" />
      </div>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-[clamp(3.6rem,10vw,5.2rem)] font-extrabold leading-none tracking-[-0.06em] text-gold-300">
            <CountUp to={years} />
          </p>
          <p className="mt-1 text-[14px] font-medium text-white/80">{label}</p>
        </div>
      </div>
    </div>
  );
}

export function Angka({ lang }: { lang: Lang }) {
  const { angka } = getT(lang);
  return (
    <section id="angka" aria-labelledby="angka-title" className="px-5 py-14 sm:px-8 lg:py-20">
      <PointerSky className="relative isolate mx-auto w-full max-w-[78rem] overflow-hidden rounded-[2rem] bg-navy-900 text-white sm:rounded-[2.5rem]">
        <div aria-hidden className="star-field absolute inset-0 -z-10 opacity-80" />
        <div aria-hidden className="absolute -left-40 -top-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(72_132_254/0.28),transparent_65%)]" />

        <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:p-14">
          <YearOrbits years={yearsActive} label={angka.yearsLabel} />

          <div>
            <h2 id="angka-title" className="h-section !text-white">
              <Words text={angka.title} />
            </h2>
            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-white/75">
              {angka.yearsNote.replace("{n}", String(yearsActive))}
            </p>

            <ul aria-label={angka.aria} className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
              {angka.items.map((it) => (
                <li key={it.id} id={it.id === "akreditasi" ? "akreditasi" : undefined} className="flex scroll-mt-28 flex-col justify-between gap-2 bg-navy-900 p-4 sm:min-h-[9.5rem] sm:p-5">
                  <p className={`font-display text-[2.6rem] font-bold leading-none tracking-[-0.045em] sm:text-[3rem] ${it.value ? "text-gold-300" : "text-white"}`}>
                    {it.value ?? (typeof it.n === "number" ? <CountUp to={it.n} /> : "XX+")}
                  </p>
                  <div>
                    <p className="text-[14px] leading-snug text-white/75">{it.label}</p>
                    {it.cert && <CertificateDialog variant="link" lang={lang} />}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PointerSky>
    </section>
  );
}
