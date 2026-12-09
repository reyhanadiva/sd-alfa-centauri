import { ArrowUpRight } from "lucide-react";
import { links } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { Rich } from "./Rich";
import { Star } from "./Doodles";
import { Sparkle } from "./space/Art";
import { Toy } from "./space/Toy";
import { VideoProfile } from "./VideoProfile";
import { BlurIn, Rise } from "./Words";
import { split } from "./split";

// Satu layar di desktop: pernyataan visi (3 baris, kutipan visi selalu satu baris),
// video besar di kiri, dua fakta singkat di kanan.
export function About({ lang }: { lang: Lang }) {
  const { about } = getT(lang);
  const count = (t: string) => t.trim().split(/\s+/).length;
  const nLead = count(about.lead);
  const nQuote = count(about.quote);
  const nTail = count(about.tail);
  // Kata pertama tautan; stabilo kuning digoreskan mulai saat kata ini muncul.
  const iLink = nLead + nQuote + nTail;
  const nLink = count(about.link);
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6fbff_50%,#eaf6ff_100%)] px-5 pb-6 pt-14 sm:px-8 lg:pb-8 lg:pt-16"
    >
      {/* Aksen tipis: planet biru mengintip di kanan, bintang kecil. Section ini lanjut mulus ke "Catatan perjalanan". */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Toy name="telescope" className="bob absolute right-2 top-[23rem] hidden h-auto w-28 sm:block lg:hidden lg:right-[1%] lg:w-36 min-[1440px]:block" style={{ "--dur": "10s", "--r": "12deg" } as React.CSSProperties} />
        <Sparkle className="twinkle absolute left-[6%] top-28 w-5" color="#ffc93c" />
        <Sparkle className="twinkle absolute left-[14%] top-48 w-3 [animation-delay:1.1s]" color="#48b9f2" />
        <Sparkle className="twinkle absolute right-[20%] bottom-16 w-4 [animation-delay:.6s]" color="#ef3b36" />
      </div>
      <div className="mx-auto flex w-full max-w-[78rem] flex-col gap-8 lg:gap-6">
        <h2
          id="tentang-title"
          className="text-center text-[1.3rem] font-medium leading-snug tracking-[-0.02em] text-navy-700 sm:text-[1.55rem] lg:text-[1.65rem]"
        >
          <Rise>
            {split(about.lead)}
            <span className="em-serif my-1 block text-[clamp(1.9rem,7vw,3.3rem)] lg:whitespace-nowrap leading-[1.1] tracking-[-0.02em] text-brand-600">
              {split(`\u2018${about.quote}\u2019`, nLead)}
            </span>
            {split(about.tail, nLead + nQuote)}{" "}
            <a
              href={links.yayasan}
              target="_blank"
              rel="noopener noreferrer"
              className="hl-draw group/l -mx-1 rounded-sm px-1 font-semibold text-navy-900"
              style={{ "--i0": iLink } as React.CSSProperties}
            >
              {split(about.link, iLink)}
              <span className="fade" style={{ "--i": iLink + nLink } as React.CSSProperties}>
                <ArrowUpRight aria-hidden className="ml-0.5 inline size-[0.8em] -translate-y-0.5 transition-transform group-hover/l:-translate-y-1 group-hover/l:translate-x-0.5" />
              </span>
            </a>
            <span className="fade" style={{ "--i": iLink + nLink } as React.CSSProperties}>.</span>
          </Rise>
        </h2>

        <div className="grid gap-4 lg:grid-cols-[1fr_17.5rem] lg:gap-5">
          <div id="profil">
            <BlurIn delay={350}>
              <VideoProfile lang={lang} className="w-full" />
            </BlurIn>
          </div>

          <BlurIn delay={550} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex flex-col justify-between gap-3 rounded-[1.5rem] bg-white/80 p-6 ring-1 ring-white shadow-[0_14px_40px_-24px_rgb(42_52_126/0.45)] backdrop-blur">
              <p className="font-display text-[3.4rem] font-semibold leading-none tracking-[-0.05em] text-brand-600">
                2009
              </p>
              <div>
                <p className="text-[17px] font-semibold text-navy-900">{about.founded}</p>
                <p className="mt-1 text-[15px] leading-snug text-navy-700">
                  {about.under}
                  <br />
                  <a
                    href={links.yayasan}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 transition hover:text-brand-600"
                  >
                    {about.foundation}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-[1.25rem] bg-toy-yellow p-6 text-navy-900 shadow-[0_6px_0_0_#e0a400,0_20px_40px_-24px_rgb(224_164_0/0.8)]">
              <div aria-hidden className="relative h-12 w-20">
                <Star className="star-a absolute left-0 top-3 size-8 -rotate-12 text-toy-red" />
                <Star className="star-b absolute left-9 top-0 size-10 rotate-6 text-white" />
              </div>
              <div>
                <p className="text-[17px] font-semibold leading-snug text-navy-900">
                  {about.twinTitle}
                </p>
                <p className="mt-1 text-[15px] leading-snug text-navy-800">
                  <Rich text={about.twinText} strong="font-semibold text-navy-900" />
                </p>
              </div>
            </div>
          </BlurIn>
        </div>
      </div>
    </section>
  );
}
