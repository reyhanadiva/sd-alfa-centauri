import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { lokasi, site, thisYear } from "@/lib/site";
import { getT, type Lang } from "@/lib/i18n";
import { Magnetic } from "./Magnetic";
import { Sparkle } from "./space/Art";
import { Toy } from "./space/Toy";
import { CtaEmblem, type EmblemVariant } from "./CtaEmblem";
import { FooterScene } from "./FooterScene";

// Lambang pusat CTA: bintang kembar "kembar" (terpasang), "kembar-jejak", atau "mainan" (contoh gambar dikirim 8 Des 2026).
const CTA_EMBLEM: EmblemVariant = "kembar";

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
    <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-xl text-white shadow-[0_3px_0_0_rgb(28_38_113/0.15)] transition-[translate,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_5px_0_0_rgb(28_38_113/0.18)] group-active:translate-y-0 ${CONTACT_TILE[tone]}`}>
      {children}
    </span>
  );
}

// Awan CTA berjalan di "jalur" yang tidak melintasi teks: di atas lambang dan di bawah tautan brosur.
const CTA_CLOUDS = [
  { name: "cloud-wide", top: "1.25rem", w: "w-32 opacity-95 lg:w-44", dur: "46s", delay: "-6s", bob: "8s", rest: "4vw" },
  { name: "cloud-tiny", top: "5rem", w: "hidden w-14 opacity-70 md:block lg:w-20", dur: "60s", delay: "-38s", bob: "9s", rest: "70vw" },
  { name: "cloud-small", top: "calc(100% - 8.5rem)", w: "w-24 opacity-90 lg:w-28", dur: "40s", delay: "-25s", bob: "7s", rest: "82vw" },
] as const;

export function Closing({ lang }: { lang: Lang }) {
  const { closing: c, lokasi: loc } = getT(lang);
  return (
    <div className="relative isolate bg-[#d9efff]">
      {/* ---------- CTA: langit biru logo yang di bagian bawah memudar jadi langit terang, menyambung ke footer (satu langit dari siang ke senja) ---------- */}
      <section
        id="spmb"
        aria-labelledby="cta-title"
        className="relative overflow-hidden rounded-t-[3rem] px-5 pb-[21rem] pt-20 text-center text-white sm:rounded-t-[4.5rem] sm:px-8 sm:pb-[24rem] sm:pt-24 xl:pb-52"
        style={{
          background:
            "radial-gradient(60rem 26rem at 50% -6%, rgb(255 255 255 / 0.3), transparent 62%), linear-gradient(180deg,#5b93fb 0%,#4a84f8 30%,#3f78ec calc(100% - 9.5rem),#5a8ff3 calc(100% - 7.5rem),#8db4f8 calc(100% - 5.25rem),#c2d8fc calc(100% - 2.75rem),#dce9fd 100%)",
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {/* berkas sinar sangat halus, berpusat tepat di tengah lambang bintang kembar
              (pusat = padding atas section + setengah tinggi lambang: 5rem + 4rem, sm: 6rem + 5rem) */}
          <div className="absolute left-1/2 top-36 size-[70rem] -translate-x-1/2 -translate-y-1/2 sm:top-44">
            <div className="spin size-full rounded-full opacity-50 [background:repeating-conic-gradient(from_0deg,rgb(255_255_255/0.16)_0deg_6deg,transparent_6deg_18deg)] [mask-image:radial-gradient(closest-side,black_10%,transparent_68%)]" style={{ "--dur": "220s" } as React.CSSProperties} />
          </div>
          {/* awan menyeberang langit (±45–60 dtk sekali lintas), naik-turun pelan */}
          {CTA_CLOUDS.map((k) => (
            <div key={k.name} className="cloud-cross absolute left-0" style={{ top: k.top, "--dur": k.dur, "--delay": k.delay, "--rest": k.rest } as React.CSSProperties}>
              <div className="cloud-bob" style={{ "--bob": k.bob } as React.CSSProperties}>
                <Toy name={k.name} sizes="200px" className={`h-auto ${k.w}`} />
              </div>
            </div>
          ))}
          <div className="absolute left-[7%] top-[44%] hidden w-16 lg:left-[11%] lg:block lg:w-20 xl:top-[22%]">
            <Toy name="balloon" className="bob w-full h-auto" style={{ "--dur": "9s", "--b": "-14px", "--r": "3deg" } as React.CSSProperties} />
          </div>
          <Toy name="planet-orange" className="bob absolute -right-6 top-16 hidden w-32 md:block lg:right-[6%] lg:w-40 h-auto" style={{ "--dur": "12s", "--r": "-14deg" } as React.CSSProperties} />
          <Sparkle className="twinkle absolute left-[24%] top-20 w-4" color="#ffffff" />
          <Sparkle className="twinkle absolute right-[26%] top-40 w-3 [animation-delay:1.2s]" color="#fff6c8" />
          <Sparkle className="twinkle absolute left-[16%] top-[58%] hidden w-3 [animation-delay:2s] md:block xl:top-[34%]" color="#ffffff" />
        </div>

        {/* Dua siswa menunjuk ke atas (foto green screen "Kebutuhan Brosur" DSC09824 & DSC09821), berdiri di awan.
            Warna sudah diselaraskan dengan langit (lebih cerah, bayangan kebiruan, cahaya tepi tipis).
            Layar < 1280 px: berdampingan di bawah tombol. >= 1280 px: mengapit teks di ruang kosong kiri-kanan.
            Ukuran & posisi: kelas .cta-kids di globals.css. Bagian bawah foto memudar dan tertutup awan. */}
        <div aria-hidden className="cta-kids pointer-events-none absolute inset-0">
          {([
            ["l", "/images/cta-siswa-kiri-v3.webp", 644, "0.7156"],
            ["r", "/images/cta-siswa-kanan-v3.webp", 701, "0.7789"],
          ] as const).map(([side, src, iw, r]) => (
            <div key={side} className={`cta-kid cta-kid-${side}`} style={{ "--r": r } as React.CSSProperties}>
              <Image src={src} alt="" width={iw} height={900} sizes="(min-width:1280px) 366px, (min-width:640px) 218px, 172px" className="cta-kid-img" />
              <Toy name="cloud-long" sizes="500px" className="cta-cloud-a h-auto" />
              <Toy name="cloud-small" sizes="230px" className="cta-cloud-b h-auto" />
            </div>
          ))}
        </div>

        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          {/* pusat: bintang kembar mengitari (pilihan di CtaEmblem.tsx) */}
          <CtaEmblem variant={CTA_EMBLEM} />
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

      </section>

      {/* ---------- Footer terang ---------- */}
      {/* footer "senja di padang": langit terang (menyambung CTA) menghangat ke arah kaki langit, butiran halus */}
      <footer className="grain relative isolate overflow-hidden bg-[linear-gradient(180deg,#dce9fd_0%,#eaf0fa_16%,#f7f2ec_36%,#fff1dc_56%,#ffe4bf_78%,#ffdcae_100%)] text-navy-800">
        <div className="relative z-10 mx-auto w-full max-w-[78rem] px-5 pb-4 pt-10 sm:px-8 sm:pt-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-[1.4fr_0.7fr_1.2fr_1fr] lg:gap-12">
            <div className="col-span-2 lg:col-span-1">
              <Image src="/images/logo-wordmark.webp" alt="SD Alfa Centauri" width={1200} height={176} sizes="280px" className="h-10 w-auto" />
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-navy-700">
                {c.about}
              </p>
              <p className="mt-3 max-w-xs text-[15px] font-bold leading-snug" style={{ color: LOGO_BLUE }}>{site.tagline}</p>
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
                {[
                  { tone: "pin", icon: <MapPin size={16} />, label: `${loc.street} ${loc.city}`, href: lokasi.mapLink, ext: true },
                  { tone: "phone", icon: <Phone size={16} />, label: site.phone, href: site.phoneHref, ext: false },
                  { tone: "wa", icon: <MessageCircle size={16} />, label: `${site.whatsappDisplay} ${c.wa}`, href: c.askWa, ext: true },
                  { tone: "ig", icon: <InstagramIcon />, label: site.instagramHandle, href: site.instagram, ext: true },
                  { tone: "mail", icon: <Mail size={16} />, label: site.email, href: `mailto:${site.email}`, ext: false },
                ].map((k) => (
                  /* ikon + teks satu tautan: ikonnya juga bisa dipencet */
                  <li key={k.tone}>
                    <a
                      href={k.href}
                      {...(k.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group -mx-1 -my-0.5 flex items-center gap-3 rounded-xl px-1 py-0.5 transition-colors hover:text-logo-ink"
                    >
                      <Tile tone={k.tone as keyof typeof CONTACT_TILE}>{k.icon}</Tile>
                      <span className={k.tone === "mail" ? "break-all" : ""}>{k.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-4 lg:order-none">
              <h3 className="text-[15px] font-bold tracking-wide" style={{ color: LOGO_BLUE }}>{c.network}</h3>
              <ul className="mt-3 space-y-2 text-[15px] lg:mt-4 lg:space-y-2.5">
                {c.jaringan.map((j) => (
                  <li key={j.href}>
                    <a href={j.href} target="_blank" rel="noopener noreferrer" className="group text-navy-700 transition hover:text-logo-ink">
                      {j.label}
                      <ArrowUpRight size={14} aria-hidden className="ml-1 inline-block align-[-1px] text-navy-700/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-logo-ink" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
        {/* kaki footer: padang berbukit di jam emas (FooterScene) */}
        <FooterScene>
          {/* hak cipta di "lapangan" tengah tanah terdepan; di ponsel rata kiri supaya tidak tertutup tombol asisten */}
          <div className="relative z-10 mx-auto w-full max-w-[78rem] px-5 pb-6 pt-3 text-[14px] [text-shadow:0_1px_2px_rgb(10_30_8/0.5)] sm:px-8 sm:pb-5 sm:pt-2 sm:text-center">
            <p className="max-w-[15rem] sm:mx-auto sm:max-w-none">© {thisYear} <span className="font-bold">{site.name}</span>. {c.rights}</p>
          </div>
        </FooterScene>
      </footer>
    </div>
  );
}
