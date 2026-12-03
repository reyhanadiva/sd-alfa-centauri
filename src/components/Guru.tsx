"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { Words } from "./Words";

// Guru & staf: tiga tab (Manajemen, Guru, Staf). Tab dengan lebih dari satu bagian punya pills
// (Guru: Guru Kelas, Guru Mapel, Guru LSSC; Staf: Caraka, Security, Staf IT/Kepegawaian/Perpustakaan, Staf TU & Keuangan).
// Manajemen tanpa pills. Isi masih placeholder: lihat `guru` di content/*.ts.
export function Guru({ lang }: { lang: Lang }) {
  const { guru } = getT(lang);
  const [tab, setTab] = useState(0);
  const [pill, setPill] = useState(0);
  const t = guru.tabs[tab];
  const g = t.groups[Math.min(pill, t.groups.length - 1)];
  const pickTab = (i: number) => {
    setTab(i);
    setPill(0);
  };

  return (
    <section id="guru" aria-labelledby="guru-title" className="px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[78rem]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-xl">
            <h2 id="guru-title" className="h-section">
              <Words text={guru.title} />
            </h2>
            <p className="mt-3 text-[17px] text-navy-700">{guru.sub}</p>
          </div>

          <div role="tablist" aria-label={guru.tabsAria} className="relative grid w-full max-w-sm grid-cols-3 rounded-full bg-paper p-1 ring-1 ring-paper-line sm:w-auto sm:min-w-[22rem]">
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-navy-900 shadow-md transition-transform duration-500 ease-brand"
              style={{ transform: `translateX(${tab * 100}%)` }}
            />
            {guru.tabs.map((x, i) => (
              <button
                key={x.key}
                role="tab"
                type="button"
                id={`guru-tab-${x.key}`}
                aria-selected={tab === i}
                aria-controls="guru-panel"
                tabIndex={tab === i ? 0 : -1}
                onClick={() => pickTab(i)}
                onKeyDown={(e) => {
                  const n = guru.tabs.length;
                  const to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i + n - 1) % n : -1;
                  if (to < 0) return;
                  e.preventDefault();
                  pickTab(to);
                  document.getElementById(`guru-tab-${guru.tabs[to].key}`)?.focus();
                }}
                className={`relative z-10 h-10 rounded-full px-3 text-[15px] font-semibold transition-colors duration-300 ${tab === i ? "text-white" : "text-navy-700 hover:text-navy-900"}`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <div id="guru-panel" role="tabpanel" aria-labelledby={`guru-tab-${t.key}`} className="mt-8 lg:mt-10">
          {t.groups.length > 1 && (
            <div role="group" aria-label={guru.pillsAria} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
              {t.groups.map((x, i) => {
                const on = i === pill;
                return (
                  <button
                    key={x.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPill(i)}
                    className={`inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14.5px] font-semibold transition-colors duration-300 ${
                      on ? "bg-brand-600 text-white" : "bg-white text-navy-800 ring-1 ring-paper-line hover:bg-brand-50"
                    }`}
                  >
                    {x.label}
                    <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[12px] tabular-nums ${on ? "bg-white/20" : "bg-paper text-navy-700"}`}>{x.people.length}</span>
                  </button>
                );
              })}
            </div>
          )}

          <ul key={`${t.key}-${pill}`} className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {g.people.map((p, i) => (
              <li key={i} className="animate-fade-up" style={{ animationDelay: `${i * 55}ms` }}>
                <div className="group relative isolate aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[linear-gradient(160deg,var(--color-paper)_0%,var(--color-brand-100)_100%)] ring-1 ring-paper-line">
                  {p.photo ? (
                    <Photo src={p.photo} alt={p.name} label={p.role} sizes="(min-width:1280px) 12rem, (min-width:640px) 30vw, 46vw" />
                  ) : (
                    <>
                      {/* Placeholder: siluet di depan cincin orbit tipis */}
                      <span aria-hidden className="absolute left-1/2 top-[44%] aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-300/70" />
                      <span aria-hidden className="absolute left-[calc(50%+26%)] top-[24%] size-2.5 rounded-full bg-gold-400" />
                      <UserRound aria-hidden strokeWidth={1.25} className="absolute left-1/2 top-[44%] size-[46%] -translate-x-1/2 -translate-y-1/2 text-brand-300" />
                      <span className="absolute inset-x-3 bottom-3 rounded-full bg-white/85 py-1 text-center text-[12px] font-semibold text-navy-700 backdrop-blur">{guru.photoSoon}</span>
                    </>
                  )}
                </div>
                <p className="mt-3 text-[16px] font-semibold leading-snug text-navy-900">{p.name}</p>
                <p className="text-[14px] leading-snug text-navy-700">{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
