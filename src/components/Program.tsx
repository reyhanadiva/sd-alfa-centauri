"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { EkskulPanel } from "./EkskulPanel";
import { ToyIcon } from "./space/ToyIcon";
import { Photo } from "./Photo";
import { Comet, Sparkle } from "./space/Art";
import { Toy } from "./space/Toy";
import { Words } from "./Words";

// Warna tiap ranah (sama dengan subjudul hero dan kelompok Prestasi)
const TONE = [
  { pill: "bg-taqwa", soft: "bg-taqwa-soft text-taqwa-ink", chip: "bg-white text-taqwa-ink ring-taqwa/40" },
  { pill: "bg-cerdas", soft: "bg-cerdas-soft text-cerdas-ink", chip: "bg-white text-cerdas-ink ring-cerdas/40" },
  { pill: "bg-kreatif", soft: "bg-kreatif-soft text-kreatif-ink", chip: "bg-white text-kreatif-ink ring-kreatif/40" },
];

/*
  Program per ranah (kiri, terang) + Ekstrakurikuler (kanan, panel malam), seperti tata letak versi lama.
  Semua panel ranah ditumpuk di satu sel grid: tinggi kotak = panel terpanjang, tidak melompat saat ganti tab,
  dan Taqwa diisi "7 karakter" dari brosur supaya tidak banyak ruang kosong. Tinggi mengikuti isi (tidak terpotong).
  Latar: fajar jingga dari section "Catatan perjalanan" memudar ke putih.
*/
export function Program({ lang }: { lang: Lang }) {
  const { program } = getT(lang);
  const { ranah } = program;
  const [state, setState] = useState({ active: 0, dir: 1 });
  const { active, dir } = state;
  const select = (i: number) => setState((s) => (i === s.active ? s : { active: i, dir: i > s.active ? 1 : -1 }));

  return (
    <section id="program" aria-labelledby="program-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff3ea_0%,#fff8f2_35%,#ffffff_100%)] px-5 pb-16 pt-10 sm:px-8 lg:pb-20 lg:pt-12">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Toy name="book-rocket" className="bob absolute -right-3 -top-2 h-auto w-24 sm:right-2 sm:top-4 sm:w-32 md:hidden lg:right-[3%] lg:block lg:w-40" style={{ "--dur": "12s", "--r": "-10deg" } as React.CSSProperties} />
        <Comet uid="prog-comet" className="absolute left-[38%] top-10 w-40 -rotate-[8deg] opacity-80 lg:w-56" />
        <Sparkle className="twinkle absolute left-[4%] top-[45%] w-4" color="#ef3b36" />
      </div>

      <div className="mx-auto w-full max-w-[78rem]">
        <h2 id="program-title" className="h-section max-w-[58rem]">
          <Words text={program.title[0] + program.title[1]} />
        </h2>

        <div className="mt-8 grid items-stretch gap-4 lg:mt-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="reveal rounded-[1.75rem] bg-white/85 p-4 shadow-[0_20px_50px_-30px_rgb(122_47_60/0.35)] ring-1 ring-[#ffe1d2] backdrop-blur sm:p-6">
            {/* Tab ranah dengan indikator berwarna yang bergeser */}
            <div role="tablist" aria-label={program.tabsAria} className="relative grid w-full max-w-md grid-cols-3 rounded-full bg-paper p-1">
              <span
                aria-hidden
                className={`absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full shadow-md transition-[transform,background-color] duration-500 ease-brand ${TONE[active].pill}`}
                style={{ transform: `translateX(${active * 100}%)` }}
              />
              {ranah.map((x, i) => (
                <button
                  key={x.key}
                  role="tab"
                  type="button"
                  id={`tab-${x.key}`}
                  aria-selected={active === i}
                  aria-controls={`panel-${x.key}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => {
                    const n = ranah.length;
                    const to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
                    if (to < 0) return;
                    e.preventDefault();
                    select(to);
                    document.getElementById(`tab-${ranah[to].key}`)?.focus();
                  }}
                  className={`relative z-10 h-10 rounded-full px-2 font-display text-[16px] font-bold transition-colors duration-300 ${active === i ? "text-navy-900" : "text-navy-700 hover:text-navy-900"}`}
                >
                  {x.key}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
              {/* Panel: ditumpuk di satu sel (di ponsel hanya panel aktif yang tampil) */}
              <div className="grid">
                {ranah.map((r, i) => {
                  const on = i === active;
                  const t = TONE[i % 3];
                  return (
                    <div
                      key={r.key}
                      id={`panel-${r.key}`}
                      role="tabpanel"
                      aria-labelledby={`tab-${r.key}`}
                      inert={!on}
                      className={`[grid-area:1/1] transition-opacity duration-300 ${on ? "opacity-100" : "pointer-events-none opacity-0 max-xl:hidden"}`}
                    >
                      <div key={on ? `${r.key}-on` : r.key} className={on ? (dir > 0 ? "slide-r" : "slide-l") : ""}>
                        <h3 className="text-[1.6rem] font-black leading-tight sm:text-[1.85rem]">{r.tagline}</h3>
                        <ul className="mt-4 grid gap-2">
                          {r.items.map((it) => (
                            <li key={it.title} className="flex items-center gap-3.5 rounded-2xl bg-white px-4 py-3 ring-1 ring-paper-line">
                              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${t.soft}`}>
                                <ToyIcon name={it.icon} size={42} />
                              </span>
                              <span className="leading-snug">
                                <span className="block text-[15.5px] font-semibold text-navy-900">{it.title}</span>
                                {"desc" in it && it.desc && (
                                  <span className="mt-0.5 block text-[14px] text-navy-700">
                                    {it.desc}
                                    {"link" in it && it.link?.href && (
                                      <>
                                        {" "}
                                        <a href={it.link.href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-0.5 font-semibold text-logo-ink underline decoration-logo-ink/40 underline-offset-2 transition hover:decoration-logo-ink">
                                          {it.link.text}
                                          <ArrowUpRight size={13} aria-hidden />
                                          <span className="sr-only">{lang === "en" ? "(opens in a new tab)" : "(buka di tab baru)"}</span>
                                        </a>
                                      </>
                                    )}
                                  </span>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                        {r.chips && (
                          <div className="mt-4 rounded-2xl bg-taqwa-soft/70 p-4">
                            <p className="font-display text-[15px] font-bold text-taqwa-ink">{r.chips.title}</p>
                            <ul className="mt-2.5 flex flex-wrap gap-1.5">
                              {r.chips.items.map((c) => (
                                <li key={c} className={`rounded-full px-3 py-1 text-[13.5px] font-semibold ring-1 ${t.chip}`}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Foto ranah: berganti dengan crossfade */}
              <div className="relative isolate aspect-[16/10] overflow-hidden rounded-2xl bg-paper-line xl:aspect-auto xl:min-h-[20rem]">
                {ranah.map((r, i) => (
                  <div key={r.key} aria-hidden={i !== active} className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-brand ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>
                    <Photo src={r.photo} alt="" label={r.photoLabel} position={r.photoPos} sizes="(min-width: 1280px) 840px, (min-width: 1024px) 40rem, 92vw" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <EkskulPanel lang={lang} />
        </div>
      </div>
    </section>
  );
}
