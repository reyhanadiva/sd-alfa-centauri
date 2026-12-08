import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { lokasi, site } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { Sparkle } from "./space/Art";
import { Sprite, WAVE_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";

// Lokasi: alamat besar (baris pertama biru) di kiri, peta di kanan.
export function Lokasi({ lang }: { lang: Lang }) {
  const t = getT(lang).lokasi;
  return (
    <section
      id="lokasi"
      aria-labelledby="lokasi-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#e6f5ff_0%,#d9efff_100%)] px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* balon udara melayang di langit di atas kartu, tidak tertutup kartu */}
        <Toy name="blimp" className="bob absolute left-[5%] top-2 h-auto w-11 sm:w-14 lg:top-3 lg:w-16" style={{ "--dur": "10s", "--b": "-8px" } as React.CSSProperties} />
        <Sparkle className="twinkle absolute right-[10%] top-8 w-5" color="#ffc93c" />
        <Sparkle className="twinkle absolute left-[40%] bottom-10 w-3 [animation-delay:1s]" color="#48b9f2" />
        <div className="bob absolute -right-2 bottom-2 hidden w-20 lg:block xl:right-[2%] xl:w-24" style={{ "--dur": "7s", "--r": "-6deg" } as React.CSSProperties}><Sprite src="/sprites/astronaut-wave.webp" frames={6} w={207} h={300} seq={WAVE_SEQ} className="w-full" /></div>
      </div>
      <div className="mx-auto grid w-full max-w-[78rem] overflow-hidden rounded-[1.75rem] bg-white shadow-lift ring-1 ring-logo-soft lg:min-h-[32rem] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex flex-col justify-between gap-8 p-7 sm:p-10">
          {/* roket "mendarat" di alamat sekolah */}
          <div aria-hidden className="pointer-events-none absolute right-8 top-6 w-9 sm:right-12 sm:w-11">
            <Toy name="rocket" className="bob w-full h-auto" style={{ "--dur": "4.5s", "--b": "-6px" } as React.CSSProperties} />
          </div>
          <p className="text-[14px] font-semibold text-navy-700">{t.label}</p>
          <div>
            <h2 id="lokasi-title" className="text-[2.4rem] leading-[1.05] sm:text-5xl">
              <span className="text-logo-ink">{t.street}</span>
              <br />
              {t.city}
            </h2>
            <p className="mt-4 text-[16px] text-navy-700">{site.name}</p>
          </div>
          <div>
            <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
              {[
                { icon: Phone, label: t.phoneLabel, value: site.phone, href: site.phoneHref, cta: t.phoneCta, ext: false },
                { icon: MessageCircle, label: t.waLabel, value: site.whatsappDisplay, href: t.waText, cta: t.waCta, ext: true },
              ].map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-logo-soft text-logo-ink">
                      <c.icon size={18} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] text-navy-700">{c.label}</span>
                      <span className="block text-[17px] font-semibold tabular-nums text-navy-900">{c.value}</span>
                    </span>
                    <span className="btn-sm inline-flex items-center rounded-full bg-logo-soft font-semibold text-logo-ink transition group-hover:bg-logo-ink group-hover:text-white">{c.cta}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={lokasi.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-md mt-5 inline-flex items-center gap-2 rounded-full bg-logo-ink font-semibold text-white shadow-[0_5px_0_0_#1f4fb8] transition-[translate,box-shadow] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_0_#1f4fb8]"
            >
              {t.directions} <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>

        <div className="relative min-h-[20rem] bg-brand-50">
          <iframe
            title={t.mapTitle}
            src={lokasi.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
