"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { Sparkle } from "./space/Art";
import { Sprite, WAVE_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";
import { Words } from "./Words";

// Warna kartu per tab (helm + pita bawah): Manajemen kuning, Guru merah, Staf biru langit (warna mainan)
const TONE = [
  { ring: "linear-gradient(145deg,#ffe08a,#ffc83a 55%,#f2a900)", bar: "bg-toy-yellow", pill: "bg-toy-yellow text-navy-900" },
  { ring: "linear-gradient(145deg,#ffb3ad,#ef3b36 55%,#c4231f)", bar: "bg-toy-red", pill: "bg-toy-red-ink text-white" },
  { ring: "linear-gradient(145deg,#c4e8ff,#48b9f2 55%,#1a6fd1)", bar: "bg-brand-400", pill: "bg-brand-600 text-white" },
];

/*
  Guru & staf sebagai "kru misi": kartu identitas dengan lubang tali di atas, foto dalam bingkai helm astronot
  (cincin berwarna per tab), nama, jabatan. Tiga tab (Manajemen, Guru, Staf); Guru dan Staf punya pills.
  Kartu ditata rata tengah, jadi kelompok kecil (2-3 orang) tetap rapi. Data: content/guru-data.ts (dari spreadsheet).
  Placeholder tampil sebagai kaca helm (bukan kotak kosong) bertuliskan "Foto menyusul".
*/
const MOBILE = 6;
const DESK = 10;

export function Guru({ lang }: { lang: Lang }) {
  const { guru } = getT(lang);
  const [tab, setTab] = useState(0);
  const [pill, setPill] = useState(0);
  const [all, setAll] = useState(false);
  const t = guru.tabs[tab];
  const g = t.groups[Math.min(pill, t.groups.length - 1)];
  const tone = TONE[tab % TONE.length];
  const pickTab = (i: number) => {
    setTab(i);
    setPill(0);
    setAll(false);
  };
  // Kelompok besar dibuka bertahap: 6 kartu di HP, 10 di layar lebar, lalu tombol "Lihat semua".
  // Dilipat hanya kalau ada cukup banyak yang tersembunyi (tidak menyembunyikan 1-2 kartu saja).
  const n = g.people.length;
  const foldM = !all && n > MOBILE + 1;
  const foldD = !all && n > DESK + 2;
  const hideClass = (i: number) => (foldD && i >= DESK ? "hidden" : foldM && i >= MOBILE ? "flex max-sm:hidden" : "flex");

  return (
    <section id="guru" aria-labelledby="guru-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f2fbf3_0%,#fffdf6_50%,#fff9ec_100%)] px-5 pb-16 pt-24 sm:px-8 lg:pb-20 lg:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[5%] top-24 hidden lg:block">
          <div className="bob w-24" style={{ "--dur": "7s", "--b": "-12px", "--r": "-6deg" } as React.CSSProperties}><Sprite src="/sprites/astronaut-wave.webp" frames={6} w={207} h={300} seq={WAVE_SEQ} className="w-full" /></div>
        </div>
        <div className="absolute bottom-10 left-[3%] hidden w-9 rotate-[30deg] md:block">
          <Toy name="rocket" className="bob w-full h-auto" style={{ "--dur": "5s" } as React.CSSProperties} />
        </div>
        <Sparkle className="twinkle absolute left-[40%] top-20 w-4" color="#48b9f2" />
        <Sparkle className="twinkle absolute right-[22%] bottom-24 w-5 [animation-delay:.8s]" color="#ffc93c" />
      </div>

      <div className="mx-auto w-full max-w-[78rem]">
        <div className="flex flex-col items-center text-center">
          <h2 id="guru-title" className="h-section">
            <Words text={guru.title} />
          </h2>
          <p className="mt-3 max-w-xl text-[17px] text-navy-700">{guru.sub}</p>

          <div role="tablist" aria-label={guru.tabsAria} className="relative mt-7 grid w-full max-w-sm grid-cols-3 rounded-full bg-white p-1 shadow-[0_10px_30px_-18px_rgb(42_52_126/0.45)] ring-1 ring-paper-line">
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
                className={`relative z-10 h-10 rounded-full px-3 font-display text-[15.5px] font-bold transition-colors duration-300 ${tab === i ? "text-white" : "text-navy-700 hover:text-navy-900"}`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <div id="guru-panel" role="tabpanel" aria-labelledby={`guru-tab-${t.key}`} className="mt-6 scroll-mt-28">
          {t.groups.length > 1 && (
            <div role="group" aria-label={guru.pillsAria} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden">
              {t.groups.map((x, i) => {
                const on = i === pill;
                return (
                  <button
                    key={x.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setPill(i);
                      setAll(false);
                    }}
                    className={`inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14.5px] font-semibold transition-colors duration-300 ${
                      on ? tone.pill : "bg-white text-navy-800 ring-1 ring-paper-line hover:bg-white/70"
                    }`}
                  >
                    {x.label}
                    <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[12px] tabular-nums ${on ? "bg-white/25" : "bg-paper text-navy-700"}`}>{x.people.length}</span>
                  </button>
                );
              })}
            </div>
          )}

          <ul key={`${t.key}-${pill}`} className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-6 sm:gap-x-5">
            {g.people.map((p, i) => (
              <li
                key={i}
                className={`animate-fade-up w-[calc(50%-0.5rem)] sm:w-[12rem] lg:w-[12.5rem] ${hideClass(i)}`}
                style={{ animationDelay: `${(all ? Math.max(0, i - (n > DESK + 2 ? DESK : MOBILE)) : Math.min(i, 9)) * 50}ms` }}
              >
                <div className="group relative flex w-full flex-col items-center rounded-[1.6rem] bg-white px-4 pb-5 pt-7 text-center shadow-[0_18px_40px_-26px_rgb(42_52_126/0.55)] ring-1 ring-paper-line transition-[translate,rotate] duration-500 ease-brand hover:-translate-y-1 hover:rotate-[-1.5deg]">
                  {/* lubang tali kartu */}
                  <span aria-hidden className="absolute left-1/2 top-2.5 h-2 w-10 -translate-x-1/2 rounded-full bg-paper-line" />
                  {/* bingkai helm */}
                  <div className="relative aspect-square w-[86%] rounded-full p-[6%]" style={{ background: tone.ring }}>
                    <Sparkle className="absolute -right-1 top-1 w-5" color="#fff" />
                    <div className="relative size-full overflow-hidden rounded-full bg-[linear-gradient(160deg,#1a6fd1_0%,#48b9f2_55%,#bfe8ff_100%)] ring-2 ring-white/70">
                      {p.photo ? (
                        <Photo src={p.photo} alt={p.name} label={p.role} sizes="12rem" />
                      ) : (
                        <>
                          <span aria-hidden className="absolute left-[18%] top-[18%] h-[22%] w-[34%] rotate-[-30deg] rounded-full border-t-[3px] border-white/70" />
                          <span aria-hidden className="absolute right-[22%] top-[58%] size-[7%] rounded-full bg-white/60" />
                          <span className="absolute inset-x-0 bottom-[22%] text-[11.5px] font-semibold text-navy-900">{guru.photoSoon}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="mt-4 font-display text-[16.5px] font-bold leading-snug text-navy-900">{p.name}</p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-navy-700">{p.role}</p>
                  <span aria-hidden className={`absolute inset-x-8 bottom-0 h-1 rounded-t-full ${tone.bar}`} />
                </div>
              </li>
            ))}
          </ul>
          {(n > MOBILE + 1 || all) && (
            <div className={`mt-8 flex justify-center ${!all && !foldD ? "sm:hidden" : ""}`}>
              <button
                type="button"
                aria-expanded={all}
                aria-controls="guru-panel"
                onClick={() => {
                  if (all) document.getElementById("guru-panel")?.scrollIntoView({ block: "start", behavior: "smooth" });
                  setAll(!all);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy-900 px-5 font-display text-[15px] font-bold text-white shadow-[0_6px_0_0_#0d1448] transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_0_#0d1448]"
              >
                {all ? guru.showLess : guru.showAll.replace("{n}", String(n))}
                <ChevronDown size={18} aria-hidden className={`transition-transform duration-300 ${all ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
