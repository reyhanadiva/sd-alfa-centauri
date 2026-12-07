import { ArrowUpRight } from "lucide-react";
import { yearsActive } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { CertificateDialog } from "./CertificateDialog";
import { CountUp } from "./CountUp";
import { Sparkle, ToyStar } from "./space/Art";
import { Sprite, WAVE_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";
import { Words } from "./Words";

/*
  "Catatan perjalanan kami" (pengganti "Mengapa memilih", hanya angka). Bukan kotak di tengah halaman:
  section penuh selebar layar yang bercerita lewat warna latar: dari biru muda (ujung section Tentang) langit siang
  makin biru seperti roket menembus awan, lalu di bawah menghangat jadi krem cerah yang menyambung ke section Program.
  Kiri: satu cincin orbit untuk setiap tahun sejak 2009, Bumi mengitari cincin terluar, keterangan di bawahnya.
  Kanan: angka sebagai lencana mainan (seperti pin/badge plastik) berwarna-warni, bukan kotak polos.
*/

// cincin = warna mainan; ledge = sisi bawah "tebal" seperti pin plastik; num = warna angka (versi gelap, kontras besar)
const TONES: Record<string, { ring: string; ledge: string; num: string }> = {
  gold: { ring: "linear-gradient(145deg,#ffe08a,#ffc83a 55%,#f2a900)", ledge: "#c98a00", num: "text-[#9a6200]" },
  coral: { ring: "linear-gradient(145deg,#ffb3ad,#ef3b36 55%,#d02c27)", ledge: "#a81f1b", num: "text-toy-red-ink" },
  mint: { ring: "linear-gradient(145deg,#a8e6b5,#43b85c 55%,#2f9a48)", ledge: "#237a38", num: "text-toy-green-ink" },
  blue: { ring: "linear-gradient(145deg,#a8e0ff,#2a9be0 55%,#1a6fd1)", ledge: "#14549e", num: "text-brand-700" },
  lilac: { ring: "linear-gradient(145deg,#ffd0a8,#ff8a3d 55%,#ec6a1c)", ledge: "#b5501a", num: "text-kreatif-ink" },
  peach: { ring: "linear-gradient(145deg,#ffffff,#a8e0ff 55%,#48b9f2)", ledge: "#2a8fd0", num: "text-brand-600" },
};
const TILT = ["-4deg", "3deg", "-2deg", "4deg", "-3deg", "2deg"];

function YearOrbits({ years, label, note }: { years: number; label: string; note: string }) {
  const rings = Array.from({ length: years }, (_, i) => i);
  const r0 = 19;
  const step = (48.5 - r0) / Math.max(1, years - 1);
  return (
    <figure className="mx-auto w-full max-w-[26rem]">
      <div className="relative aspect-square">
        <div aria-hidden className="breathe absolute inset-[24%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.95),rgb(255_236_170/0.5)_50%,transparent_72%)] blur-md" />
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
          {rings.map((i) => (
            <circle
              key={i}
              cx="50" cy="50" r={r0 + i * step}
              fill="none"
              pathLength={1}
              strokeWidth={i === years - 1 ? 0.34 : 0.2}
              className="ring-draw stroke-white"
              style={{ opacity: 0.3 + (i / years) * 0.6, "--delay": `${0.04 * i}s` } as React.CSSProperties}
            />
          ))}
        </svg>
        {/* Bumi di cincin terluar */}
        <div aria-hidden className="spin absolute inset-[1.5%]" style={{ "--dur": "16s" } as React.CSSProperties}>
          <span className="absolute left-1/2 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_62%_58%,#3fbf8f_0_18%,transparent_19%),radial-gradient(circle_at_32%_28%,#bfe3ff,#3d86f5_55%,#18205c)] shadow-[0_0_16px_rgb(111_157_255/0.9)] sm:size-5" />
        </div>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-display text-[clamp(3.8rem,11vw,5.6rem)] font-black leading-none tracking-[-0.04em] text-ink [text-shadow:0_4px_0_rgb(255_255_255/0.7)]">
              <CountUp to={years} />
            </p>
            <p className="mt-1 text-[14px] font-semibold text-navy-800">{label}</p>
          </div>
        </div>
      </div>
      <figcaption className="mx-auto mt-5 max-w-xs rounded-2xl bg-white/70 px-4 py-3 text-center text-[16px] leading-relaxed text-navy-800 backdrop-blur">
        {note.replace("{n}", String(years))}
      </figcaption>
    </figure>
  );
}

export function Angka({ lang }: { lang: Lang }) {
  const { angka } = getT(lang);
  return (
    <section
      id="angka"
      aria-labelledby="angka-title"
      className="relative isolate overflow-hidden px-5 pb-28 pt-28 text-navy-900 sm:px-8 lg:flex lg:min-h-[100svh] lg:items-center lg:py-16"
      style={{
        background:
          "linear-gradient(180deg,#eaf6ff 0,#c4e8ff 3rem,#8fd3fb 8rem,#6cc4f5 14rem,#6cc4f5 calc(100% - 12rem),#a6dcfb calc(100% - 7rem),#ffe7c4 calc(100% - 2.5rem),#fff3ea 100%)",
      }}
    >
      {/* Awan mainan hanyut pelan di langit siang + sinar matahari lembut */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-1/4 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(255_247_214/0.7),transparent_65%)]" />
        <Toy name="cloud" className="drift-slow absolute left-[2%] top-[22%] w-44 opacity-95 lg:w-56 h-auto" />
        <Toy name="cloud-mid" className="drift-slow absolute right-[6%] top-[14rem] w-32 opacity-90 [animation-delay:-8s] lg:w-40 h-auto" />
        <Toy name="cloud-long" className="drift-slow absolute left-[38%] bottom-[16rem] w-44 opacity-90 [animation-delay:-14s] lg:w-56 h-auto" />
        <Toy name="cloud-tiny" className="drift-slow absolute right-[22%] bottom-[22%] hidden w-24 opacity-85 [animation-delay:-4s] lg:block h-auto" />
      </div>

      {/* Roket naik menembus langit di zona transisi atas, dengan jejak putus-putus */}
      <div aria-hidden className="pointer-events-none absolute left-[4%] top-2 h-[7rem] w-[7rem] sm:left-[6%] lg:left-[3%] lg:top-6">
        <svg viewBox="0 0 220 240" className="absolute inset-0 size-full" fill="none">
          <path d="M10 236 C40 190 80 150 120 110 S180 50 196 20" stroke="#ffffff" strokeOpacity=".9" strokeWidth="2.5" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>
        <div className="bob absolute -right-2 -top-4 w-10 sm:w-12" style={{ "--dur": "5s", "--b": "-8px", "--r": "40deg" } as React.CSSProperties}>
          <Toy name="rocket" className="w-full h-auto" />
        </div>
      </div>

      {/* Astronot melambai di fajar, kanan bawah */}
      <div aria-hidden className="pointer-events-none absolute bottom-[3rem] right-[6%] hidden sm:block">
        <div className="bob w-20 lg:w-24" style={{ "--dur": "6s", "--b": "-10px", "--r": "8deg" } as React.CSSProperties}><Sprite src="/sprites/astronaut-wave.webp" frames={6} w={207} h={300} seq={WAVE_SEQ} className="w-full" /></div>
      </div>
      <Sparkle className="twinkle pointer-events-none absolute bottom-[8rem] left-[12%] w-5" color="#ffc83a" />

      <div className="mx-auto grid w-full max-w-[78rem] items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <YearOrbits years={yearsActive} label={angka.yearsLabel} note={angka.yearsNote} />

        <div>
          <h2 id="angka-title" className="h-section !text-ink">
            <Words text={angka.title} />
          </h2>

          <ul aria-label={angka.aria} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-6">
            {angka.items.map((it, i) => {
              const t = TONES[it.tone] ?? TONES.blue;
              return (
                <li key={it.id} id={it.id === "akreditasi" ? "akreditasi" : undefined} className="flex scroll-mt-28 flex-col items-center text-center">
                  {/* Lencana misi: cincin warna + jahitan putus-putus + lingkaran malam berisi angka */}
                  <div
                    className="relative aspect-square w-full max-w-[11.5rem] rounded-full p-[7%] transition-[rotate,scale] duration-500 ease-brand hover:scale-[1.04]"
                    style={{ background: t.ring, rotate: TILT[i % TILT.length], boxShadow: `0 7px 0 0 ${t.ledge}, 0 22px 36px -18px rgb(28 38 113 / 0.55)` }}
                  >
                    <span aria-hidden className="absolute inset-[3.5%] rounded-full border-[2px] border-dashed border-white/70" />
                    <span aria-hidden className="absolute left-[16%] top-[9%] h-[14%] w-[30%] -rotate-[28deg] rounded-full bg-white/50 blur-[2px]" />
                    <Sparkle className="absolute left-1/2 top-[1.5%] w-[9%] -translate-x-1/2" color="#fff" />
                    {/* stiker bintang merah di lencana akreditasi (prestasi), bukan menimpa judul */}
                    {it.cert && <ToyStar uid="ang-star" color="red" className="absolute -right-[4%] -top-[4%] z-10 w-[26%] rotate-[14deg] drop-shadow-[0_4px_4px_rgb(120_20_20/0.3)]" />}
                    <div className="relative grid size-full place-items-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#ffffff,#f3f9ff_60%,#dcecfa)] px-[12%] text-center shadow-[inset_0_3px_6px_rgb(28_38_113/0.18)]">
                      <div>
                        <p className={`font-display font-black leading-none tracking-[-0.04em] ${t.num} ${it.value && it.value.length > 2 ? "text-[clamp(1.7rem,6vw,2.4rem)]" : "text-[clamp(2.4rem,8vw,3.3rem)]"}`}>
                          {it.value ?? (typeof it.n === "number" ? <CountUp to={it.n} /> : "XX+")}
                        </p>
                        <p className="mt-1.5 text-[12px] font-medium leading-snug text-navy-800 sm:text-[13px]">{it.label}</p>
                      </div>
                    </div>
                  </div>
                  {it.cert && <div className="mt-2"><CertificateDialog variant="link" lang={lang} /></div>}
                  {it.href && (
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 -my-3 mt-[-0.25rem] inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap py-3 text-[14px] font-semibold text-navy-900 underline decoration-navy-900/30 underline-offset-4 transition hover:decoration-navy-900"
                    >
                      {it.linkLabel}
                      <ArrowUpRight size={15} aria-hidden />
                      <span className="sr-only">{lang === "en" ? "(opens in a new tab)" : "(buka di tab baru)"}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
