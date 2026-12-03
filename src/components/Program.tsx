"use client";

import { useState } from "react";
import { getT, type Lang } from "@/lib/i18n";
import { Icon } from "./icons";
import { Photo } from "./Photo";
import { Words } from "./Words";

// Warna tiap ranah (sama dengan subjudul hero dan kelompok Prestasi)
const TONE = {
  Taqwa: { pill: "bg-taqwa", soft: "bg-taqwa-soft text-taqwa-ink", dot: "text-taqwa" },
  Cerdas: { pill: "bg-cerdas", soft: "bg-cerdas-soft text-cerdas-ink", dot: "text-cerdas" },
  Kreatif: { pill: "bg-kreatif", soft: "bg-kreatif-soft text-kreatif-ink", dot: "text-kreatif" },
} as const;
const toneOf = (i: number) => Object.values(TONE)[i % 3];

// Program per ranah (tab) + 11 ekstrakurikuler (kisi 12 sel: satu sel judul + 11 kegiatan, jadi selalu rata:
// 3 kolom × 4, 4 × 3, atau 6 × 2). Semua panel ranah ditumpuk di sel grid yang sama, jadi tinggi kotak = panel
// terpanjang dan tidak "melompat" saat ganti tab (di ponsel hanya panel aktif yang tampil, supaya tidak ada ruang kosong). Tidak ada tinggi tetap berbasis layar: tidak terpotong di laptop pendek.
export function Program({ lang }: { lang: Lang }) {
  const { program } = getT(lang);
  const { ranah, ekskul } = program;
  const [state, setState] = useState({ active: 0, dir: 1 });
  const { active, dir } = state;
  const select = (i: number) => setState((s) => (i === s.active ? s : { active: i, dir: i > s.active ? 1 : -1 }));

  return (
    <section id="program" aria-labelledby="program-title" className="px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[78rem]">
        <h2 id="program-title" className="h-section max-w-3xl">
          <Words text={program.title[0] + program.title[1]} />
        </h2>

        <div className="reveal mt-8 rounded-[1.75rem] bg-paper p-4 sm:p-6 lg:mt-10 lg:p-8">
          {/* Tab ranah dengan indikator berwarna yang bergeser */}
          <div role="tablist" aria-label={program.tabsAria} className="relative grid w-full max-w-md grid-cols-3 rounded-full bg-white p-1 ring-1 ring-paper-line">
            <span
              aria-hidden
              className={`absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full shadow-md transition-[transform,background-color] duration-500 ease-brand ${toneOf(active).pill}`}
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
                className={`relative z-10 h-10 rounded-full px-2 text-[15px] font-semibold transition-colors duration-300 ${active === i ? "text-navy-900" : "text-navy-700 hover:text-navy-900"}`}
              >
                {x.key}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
            {/* Panel: ditumpuk di satu sel */}
            <div className="grid">
              {ranah.map((r, i) => {
                const on = i === active;
                const t = toneOf(i);
                return (
                  <div
                    key={r.key}
                    id={`panel-${r.key}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${r.key}`}
                    inert={!on}
                    className={`[grid-area:1/1] flex flex-col transition-opacity duration-300 ${on ? "opacity-100" : "pointer-events-none opacity-0 max-lg:hidden"}`}
                  >
                    <div key={on ? `${r.key}-on` : r.key} className={on ? (dir > 0 ? "slide-r" : "slide-l") : ""}>
                      <h3 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] sm:text-[2.1rem]">{r.tagline}</h3>
                      <ul className="mt-5 grid gap-2">
                        {r.items.map((it) => (
                          <li key={it.title} className="flex items-center gap-3.5 rounded-2xl bg-white px-4 py-3 ring-1 ring-paper-line">
                            <span className={`grid size-10 shrink-0 place-items-center rounded-full ${t.soft}`}>
                              <Icon name={it.icon} size={19} />
                            </span>
                            <span className="leading-snug">
                              <span className="block text-[15.5px] font-semibold text-navy-900">{it.title}</span>
                              {"desc" in it && it.desc && <span className="mt-0.5 block text-[14px] text-navy-700">{it.desc}</span>}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Foto ranah: berganti dengan crossfade */}
            <div className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-paper-line lg:aspect-auto lg:min-h-[20rem]">
              {ranah.map((r, i) => (
                <div key={r.key} aria-hidden={i !== active} className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-brand ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>
                  <Photo src={r.photo} alt="" label={r.photoLabel} sizes="(min-width: 1024px) 34rem, 92vw" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ekstrakurikuler */}
        <ul id="ekskul" aria-label={ekskul.title} className="reveal mt-4 grid scroll-mt-28 grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          <li className="col-span-1 flex flex-col justify-between gap-3 rounded-2xl bg-navy-900 p-4 text-white sm:p-5">
            <p className="font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.05em] text-gold-300 sm:text-[3.2rem]">{ekskul.items.length}</p>
            <div>
              <h3 className="text-[1.05rem] font-bold leading-tight !text-white sm:text-[1.2rem]">
                <span className="sm:hidden">{ekskul.short}</span>
                <span className="max-sm:hidden">{ekskul.title}</span>
              </h3>
              <p className="mt-1 hidden text-[13px] leading-snug text-white/70 sm:block">{ekskul.sub}</p>
            </div>
          </li>
          {ekskul.items.map((e) => (
            <li key={e.label} className="group flex min-h-[7.5rem] flex-col items-center justify-center gap-3 rounded-2xl bg-white p-3 text-center ring-1 ring-paper-line sm:min-h-[8.5rem]">
              <span className="relative grid size-12 place-items-center rounded-full bg-brand-100 text-brand-700">
                <span aria-hidden className="orbit-dot text-brand-400" />
                <Icon name={e.icon} size={21} />
              </span>
              <span className="text-[14px] font-semibold leading-tight text-navy-900 sm:text-[15px]">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
