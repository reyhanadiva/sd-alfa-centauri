import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { lokasi, site, thisYear } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { Magnetic } from "./Magnetic";
import { CloudBank, Sparkle, ToyStar } from "./space/Art";
import { Sprite, STAR_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
    </svg>
  );
}

// Penutup (Des 2026): langit BIRU LOGO (#4A84F8 → biru tua) untuk CTA, bintang mainan tersenyum sebagai pusat,
// lalu deret awan putih turun ke footer TERANG (sama dengan nuansa bagian atas). Warna logo dipakai sebagai aksen:
// judul kolom & tagline biru logo, ikon kontak dalam keping warna mainan.
const LOGO_BLUE = "#2f63d6"; // biru logo yang digelapkan sedikit: lolos kontras AA di atas latar terang

const CONTACT_TILE = {
  pin: "bg-toy-red", phone: "bg-logo", wa: "bg-toy-green", ig: "bg-toy-orange", mail: "bg-toy-yellow text-navy-900",
};

function Tile({ tone, children }: { tone: keyof typeof CONTACT_TILE; children: React.ReactNode }) {
  return (
    <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-xl text-white shadow-[0_3px_0_0_rgb(28_38_113/0.15)] ${CONTACT_TILE[tone]}`}>
      {children}
    </span>
  );
}

export function Closing({ lang }: { lang: Lang }) {
  const { closing: c, lokasi: loc } = getT(lang);
  return (
    <div className="relative isolate">
      {/* ---------- CTA: langit biru logo ---------- */}
      <section
        id="spmb"
        aria-labelledby="cta-title"
        className="relative overflow-hidden rounded-t-[3rem] px-5 pb-40 pt-20 text-center text-white sm:rounded-t-[4.5rem] sm:px-8 sm:pb-48 sm:pt-24"
        style={{
          background:
            "radial-gradient(60rem 26rem at 50% -6%, rgb(255 255 255 / 0.3), transparent 62%), linear-gradient(180deg,#5b93fb 0%,#4a84f8 30%,#3a6fe0 68%,#3168d8 100%)",
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {/* berkas sinar sangat halus di belakang bintang */}
          <div className="absolute left-1/2 top-24 size-[70rem] -translate-x-1/2 -translate-y-1/2">
            <div className="spin size-full rounded-full opacity-50 [background:repeating-conic-gradient(from_0deg,rgb(255_255_255/0.16)_0deg_6deg,transparent_6deg_18deg)] [mask-image:radial-gradient(closest-side,black_10%,transparent_68%)]" style={{ "--dur": "220s" } as React.CSSProperties} />
          </div>
          <Toy name="cloud" className="drift-slow absolute left-[3%] top-28 hidden w-36 opacity-95 md:block lg:w-44 h-auto" />
          <Toy name="cloud" className="drift-slow absolute right-[4%] top-[55%] hidden w-28 opacity-90 [animation-delay:-9s] md:block lg:w-36 h-auto" />
          <div className="absolute bottom-40 left-[7%] hidden w-16 rotate-[18deg] md:block lg:left-[11%] lg:w-20">
            <Toy name="rocket" className="bob w-full h-auto" style={{ "--dur": "5s", "--b": "-10px" } as React.CSSProperties} />
          </div>
          <Toy name="planet-orange" className="bob absolute -right-6 top-16 hidden w-32 md:block lg:right-[6%] lg:w-40 h-auto" style={{ "--dur": "12s", "--r": "-14deg" } as React.CSSProperties} />
          <Sparkle className="twinkle absolute left-[24%] top-20 w-4" color="#ffffff" />
          <Sparkle className="twinkle absolute right-[26%] top-40 w-3 [animation-delay:1.2s]" color="#fff6c8" />
          <Sparkle className="twinkle absolute left-[16%] top-[58%] hidden w-3 [animation-delay:2s] md:block" color="#ffffff" />
        </div>

        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          {/* pusat: bintang mainan tersenyum (sprite) dengan bintang kecil merah, "bintang kembar" Alfa Centauri */}
          <div aria-hidden className="relative w-24 sm:w-28">
            <div className="bob" style={{ "--dur": "6s", "--b": "-8px" } as React.CSSProperties}>
              <Sprite src="/sprites/star.webp" frames={6} w={208} h={201} seq={STAR_SEQ} eager className="w-full drop-shadow-[0_12px_16px_rgb(20_50_140/0.35)]" />
            </div>
            <ToyStar uid="cta-twin" color="red" className="bob absolute -right-6 top-1 w-8 sm:-right-7 sm:w-9" style={{ "--dur": "4.5s", "--b": "-6px", "--r": "16deg" } as React.CSSProperties} />
          </div>
          <h2 id="cta-title" className="mt-7 text-balance text-[2.6rem] font-black leading-[1.02] tracking-[-0.025em] !text-white [text-shadow:0_4px_0_rgb(20_50_140/0.35)] sm:text-6xl lg:text-[4.4rem]">
            {c.title[0]}
            <span className="whitespace-nowrap">{c.title[1]}</span>
          </h2>
          <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-white">
            {c.text}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Magnetic>
            <a
              href={c.registerWa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-4 text-[17px] font-bold"
            >
              {c.register} <ArrowUpRight size={20} aria-hidden />
            </a>
            </Magnetic>
            <a
              href={c.askWa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[17px] font-bold text-navy-900 shadow-[0_6px_0_0_#1f4fb8] transition-[translate,box-shadow] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_0_#1f4fb8]"
            >
              <MessageCircle size={19} aria-hidden /> {c.ask}
            </a>
          </div>
          <a
            href={site.brosur[lang]}
            download
            className="mt-7 inline-flex items-center gap-2 text-[15.5px] font-semibold text-white underline decoration-white/50 underline-offset-4 transition hover:decoration-white"
          >
            <Download size={17} aria-hidden /> {c.brosur}
          </a>
        </div>

        {/* deret awan: CTA biru turun ke footer terang (warna depan = latar footer) */}
        <CloudBank tone={["#a9cbff", "#dbe9ff", "#f4f9ff"]} className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-24 w-full sm:h-32 lg:h-36" />
      </section>

      {/* ---------- Footer terang ---------- */}
      <footer className="bg-[#f4f9ff] text-navy-800">
        <div className="mx-auto w-full max-w-[78rem] px-5 pb-24 pt-6 sm:px-8 sm:pb-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-[1.4fr_0.7fr_1.2fr_1fr] lg:gap-12">
            <div className="col-span-2 lg:col-span-1">
              <Image src="/images/logo-horizontal.png" alt="SD Alfa Centauri" width={1200} height={232} sizes="260px" className="h-12 w-auto" />
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-navy-700">
                {c.about}
              </p>
              <p className="mt-3 max-w-xs text-[15px] font-bold leading-snug" style={{ color: LOGO_BLUE }}>{site.tagline}</p>
              <div aria-hidden className="mt-5 flex items-end gap-3">
                <Toy name="rocket" className="w-8 rotate-[18deg] h-auto" />
                <Toy name="planet-orange" className="w-12 h-auto" />
                <ToyStar uid="foot-star" color="yellow" className="w-7 -rotate-12" />
              </div>
            </div>

            <nav aria-label={c.explore} className="order-3 lg:order-none">
              <h3 className="text-[15px] font-bold tracking-wide" style={{ color: LOGO_BLUE }}>{c.explore}</h3>
              <ul className="mt-3 space-y-2 text-[15px] lg:mt-4 lg:space-y-2.5">
                {c.explorer.map(([l, h]) => (
                  <li key={h}><a href={h} className="text-navy-700 transition hover:text-logo-ink">{l}</a></li>
                ))}
              </ul>
            </nav>

            <div className="order-2 col-span-2 lg:order-none lg:col-span-1">
              <h3 className="text-[15px] font-bold tracking-wide" style={{ color: LOGO_BLUE }}>{c.visit}</h3>
              <ul className="mt-4 space-y-3 text-[15px] text-navy-800">
                <li className="flex items-center gap-3"><Tile tone="pin"><MapPin size={16} /></Tile><a href={lokasi.mapLink} target="_blank" rel="noopener noreferrer" className="transition hover:text-logo-ink">{loc.street} {loc.city}</a></li>
                <li className="flex items-center gap-3"><Tile tone="phone"><Phone size={16} /></Tile><a href={site.phoneHref} className="transition hover:text-logo-ink">{site.phone}</a></li>
                <li className="flex items-center gap-3"><Tile tone="wa"><MessageCircle size={16} /></Tile><a href={c.askWa} target="_blank" rel="noopener noreferrer" className="transition hover:text-logo-ink">{site.whatsappDisplay} {c.wa}</a></li>
                <li className="flex items-center gap-3"><Tile tone="ig"><InstagramIcon /></Tile><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition hover:text-logo-ink">{site.instagramHandle}</a></li>
                <li className="flex items-center gap-3"><Tile tone="mail"><Mail size={16} /></Tile><a href={`mailto:${site.email}`} className="break-all transition hover:text-logo-ink">{site.email}</a></li>
              </ul>
            </div>

            <div className="order-4 lg:order-none">
              <h3 className="text-[15px] font-bold tracking-wide" style={{ color: LOGO_BLUE }}>{c.network}</h3>
              <ul className="mt-3 space-y-2 text-[15px] lg:mt-4 lg:space-y-2.5">
                {c.jaringan.map((j) => (
                  <li key={j.href}>
                    <a href={j.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-navy-700 transition hover:text-logo-ink">
                      {j.label}
                      <ArrowUpRight size={14} aria-hidden className="text-navy-700/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-logo-ink" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-navy-900/10 pt-5 text-[14px] text-navy-700">
            <p>© {thisYear} {site.name}. {c.rights}</p>
            <span aria-hidden className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-toy-red" /><span className="size-2.5 rounded-full bg-toy-yellow" /><span className="size-2.5 rounded-full bg-logo" /><span className="size-2.5 rounded-full bg-toy-green" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
