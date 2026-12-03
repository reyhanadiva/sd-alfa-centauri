import { yearsActive } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { CertificateDialog } from "./CertificateDialog";
import { CountUp } from "./CountUp";
import { Astronaut, Rocket, Sparkle } from "./space/Art";
import { Twinkles } from "./Sky";
import { Words } from "./Words";

/*
  "Catatan perjalanan kami" (pengganti "Mengapa memilih", hanya angka). Bukan kotak di tengah halaman:
  section penuh selebar layar yang bercerita lewat warna latar. Dari lila muda (ujung section Tentang) langit makin
  gelap seperti roket naik ke orbit, lalu di bawah berubah jadi fajar jingga yang menyambung ke section Program.
  Kiri: satu cincin orbit untuk setiap tahun sejak 2009, Bumi mengitari cincin terluar, keterangan di bawahnya.
  Kanan: angka sebagai lencana misi (patch bordir) berwarna-warni, bukan kotak polos.
*/

const TONES: Record<string, { ring: string; num: string }> = {
  gold: { ring: "linear-gradient(145deg,#ffe08a,#f2b200)", num: "text-gold-300" },
  coral: { ring: "linear-gradient(145deg,#ffb19c,#f2463d)", num: "text-[#ffb19c]" },
  mint: { ring: "linear-gradient(145deg,#a5f3d9,#2fb894)", num: "text-[#a5f3d9]" },
  blue: { ring: "linear-gradient(145deg,#a4c0ff,#2f6bea)", num: "text-[#b4ccff]" },
  lilac: { ring: "linear-gradient(145deg,#d9c8ff,#7d5fe0)", num: "text-[#d9c8ff]" },
  peach: { ring: "linear-gradient(145deg,#ffe1d2,#ff9f7a)", num: "text-[#ffd2bd]" },
};
const TILT = ["-4deg", "3deg", "-2deg", "4deg", "-3deg", "2deg"];

function YearOrbits({ years, label, note }: { years: number; label: string; note: string }) {
  const rings = Array.from({ length: years }, (_, i) => i);
  const r0 = 19;
  const step = (48.5 - r0) / Math.max(1, years - 1);
  return (
    <figure className="mx-auto w-full max-w-[26rem]">
      <div className="relative aspect-square">
        <div aria-hidden className="breathe absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgb(255_201_60/0.6),rgb(255_140_90/0.18)_55%,transparent_72%)] blur-md" />
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
          {rings.map((i) => (
            <circle
              key={i}
              cx="50" cy="50" r={r0 + i * step}
              fill="none"
              pathLength={1}
              strokeWidth={i === years - 1 ? 0.34 : 0.2}
              className="ring-draw stroke-[#b4ccff]"
              style={{ opacity: 0.14 + (i / years) * 0.55, "--delay": `${0.04 * i}s` } as React.CSSProperties}
            />
          ))}
        </svg>
        {/* Bumi di cincin terluar */}
        <div aria-hidden className="spin absolute inset-[1.5%]" style={{ "--dur": "16s" } as React.CSSProperties}>
          <span className="absolute left-1/2 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_62%_58%,#3fbf8f_0_18%,transparent_19%),radial-gradient(circle_at_32%_28%,#bfe3ff,#3d86f5_55%,#18205c)] shadow-[0_0_16px_rgb(111_157_255/0.9)] sm:size-5" />
        </div>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-display text-[clamp(3.8rem,11vw,5.6rem)] font-black leading-none tracking-[-0.04em] text-gold-300 [text-shadow:0_0_30px_rgb(255_201_60/0.45)]">
              <CountUp to={years} />
            </p>
            <p className="mt-1 text-[14px] font-medium text-white/85">{label}</p>
          </div>
        </div>
      </div>
      <figcaption className="mx-auto mt-5 max-w-xs text-center text-[16px] leading-relaxed text-white/85">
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
      className="relative isolate overflow-hidden px-5 pb-[15rem] pt-[14rem] text-white sm:px-8 lg:pb-[16rem] lg:pt-[15rem]"
      style={{
        background:
          "linear-gradient(180deg,#f3efff 0,#cfc8f4 4rem,#6d63c9 9rem,#2a2c86 13rem,#121852 18rem,#0e1442 22rem,#0e1442 calc(100% - 20rem),#262a7e calc(100% - 15rem),#8a5fb8 calc(100% - 10rem),#ff9fa0 calc(100% - 5.5rem),#ffd6bf calc(100% - 2.5rem),#fff3ea 100%)",
      }}
    >
      {/* Bintang muncul pelan saat langit menggelap, hilang lagi saat fajar */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent_9rem,black_19rem,black_calc(100%-19rem),transparent_calc(100%-9rem))]">
        <div className="star-field absolute inset-0 opacity-90" />
        <Twinkles color="text-white/80" />
        <div className="absolute -left-40 top-1/3 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(125_95_224/0.35),transparent_65%)]" />
        <div className="absolute -right-48 bottom-1/3 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(255_110_190/0.18),transparent_65%)]" />
      </div>

      {/* Roket naik menembus langit di zona transisi atas, dengan jejak putus-putus */}
      <div aria-hidden className="pointer-events-none absolute left-[6%] top-[1.5rem] h-[13rem] w-[13rem] sm:left-[10%] lg:left-[14%]">
        <svg viewBox="0 0 220 240" className="absolute inset-0 size-full" fill="none">
          <path d="M10 236 C40 190 80 150 120 110 S180 50 196 20" stroke="#7d5fe0" strokeOpacity=".55" strokeWidth="2.5" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>
        <div className="bob absolute -right-2 -top-4 w-10 sm:w-12" style={{ "--dur": "5s", "--b": "-8px", "--r": "40deg" } as React.CSSProperties}>
          <Rocket uid="angka-rk" />
        </div>
      </div>

      {/* Astronot melambai di fajar, kanan bawah */}
      <div aria-hidden className="pointer-events-none absolute bottom-[3rem] right-[6%] hidden sm:block">
        <Astronaut uid="angka-astro" className="bob w-24 lg:w-28" style={{ "--dur": "6s", "--b": "-10px", "--r": "12deg" } as React.CSSProperties} />
      </div>
      <Sparkle className="twinkle pointer-events-none absolute bottom-[8rem] left-[12%] w-5" color="#fff" />

      <div className="mx-auto grid w-full max-w-[78rem] items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <YearOrbits years={yearsActive} label={angka.yearsLabel} note={angka.yearsNote} />

        <div>
          <h2 id="angka-title" className="h-section !text-white">
            <Words text={angka.title} />
          </h2>

          <ul aria-label={angka.aria} className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
            {angka.items.map((it, i) => {
              const t = TONES[it.tone] ?? TONES.blue;
              return (
                <li key={it.id} id={it.id === "akreditasi" ? "akreditasi" : undefined} className="flex scroll-mt-28 flex-col items-center text-center">
                  {/* Lencana misi: cincin warna + jahitan putus-putus + lingkaran malam berisi angka */}
                  <div
                    className="relative aspect-square w-full max-w-[11.5rem] rounded-full p-[7%] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] transition-[rotate,scale] duration-500 ease-brand hover:scale-[1.04]"
                    style={{ background: t.ring, rotate: TILT[i % TILT.length] }}
                  >
                    <span aria-hidden className="absolute inset-[3.5%] rounded-full border-[2px] border-dashed border-white/55" />
                    <Sparkle className="absolute left-1/2 top-[1.5%] w-[9%] -translate-x-1/2" color="#fff" />
                    <div className="relative grid size-full place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a347e,#0e1442_70%)] px-[12%] text-center">
                      <div>
                        <p className={`font-display font-black leading-none tracking-[-0.04em] ${t.num} ${it.value && it.value.length > 2 ? "text-[clamp(1.7rem,6vw,2.4rem)]" : "text-[clamp(2.4rem,8vw,3.3rem)]"}`}>
                          {it.value ?? (typeof it.n === "number" ? <CountUp to={it.n} /> : "XX+")}
                        </p>
                        <p className="mt-1.5 text-[12px] leading-snug text-white/85 sm:text-[13px]">{it.label}</p>
                      </div>
                    </div>
                  </div>
                  {it.cert && <div className="mt-2"><CertificateDialog variant="link" lang={lang} /></div>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
