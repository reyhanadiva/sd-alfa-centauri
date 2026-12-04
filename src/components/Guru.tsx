"use client";

import { useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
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
type Tone = (typeof TONE)[number];

/*
  Guru & staf sebagai "kru misi": kartu identitas dengan lubang tali di atas, foto dalam bingkai helm astronot
  (cincin berwarna per tab), nama, jabatan. Tiga tab (Manajemen, Guru, Staf); Guru dan Staf punya pills.
  Kartu ditata rata tengah, jadi kelompok kecil (2-3 orang) tetap rapi. Data: content/guru-data.ts (dari spreadsheet).
  Placeholder tampil sebagai kaca helm (bukan kotak kosong) bertuliskan "Foto menyusul".
  Pencarian: mengetik nama, kelas ("4A"), atau mapel menampilkan hasil dari semua tab sekaligus (satu kartu per orang,
  jabatannya digabung), supaya orang tua cepat menemukan wali kelas anaknya.
*/
const MOBILE = 6;
const DESK = 10;

const norm = (s: string) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

type Person = { name: string; role: string; photo?: string };

// Indeks pencarian per bahasa (dihitung sekali): satu entri per orang (nama sama = orang sama),
// semua jabatan + nama kelompok dan tabnya.
type Entry = { p: Person; roles: string[]; tone: number; hay: string };
const INDEX = new Map<Lang, Entry[]>();
function searchIndex(lang: Lang): Entry[] {
  const hit = INDEX.get(lang);
  if (hit) return hit;
  const m = new Map<string, Entry>();
  getT(lang).guru.tabs.forEach((tb, ti) =>
    tb.groups.forEach((gr) =>
      gr.people.forEach((p) => {
        const e = m.get(p.name) ?? { p, roles: [], tone: ti, hay: norm(p.name) };
        if (!e.roles.includes(p.role)) e.roles.push(p.role);
        e.hay += " " + norm(`${p.role} ${gr.label} ${tb.label}`);
        m.set(p.name, e);
      }),
    ),
  );
  const out = [...m.values()];
  INDEX.set(lang, out);
  return out;
}

function Card({ p, tone, photoSoon, className = "", delay = 0 }: { p: Person; tone: Tone; photoSoon: string; className?: string; delay?: number }) {
  return (
    <li className={`animate-fade-up w-[calc(50%-0.5rem)] sm:w-[12rem] lg:w-[12.5rem] ${className}`} style={{ animationDelay: `${delay}ms` }}>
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
                <span className="absolute inset-x-0 bottom-[22%] text-[11.5px] font-semibold text-navy-900">{photoSoon}</span>
              </>
            )}
          </div>
        </div>
        <p className="mt-4 font-display text-[16.5px] font-bold leading-snug text-navy-900">{p.name}</p>
        <p className="mt-0.5 text-[13.5px] leading-snug text-navy-700">{p.role}</p>
        <span aria-hidden className={`absolute inset-x-8 bottom-0 h-1 rounded-t-full ${tone.bar}`} />
      </div>
    </li>
  );
}

export function Guru({ lang }: { lang: Lang }) {
  const { guru } = getT(lang);
  const [tab, setTab] = useState(0);
  const [pill, setPill] = useState(0);
  const [all, setAll] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const t = guru.tabs[tab];
  const g = t.groups[Math.min(pill, t.groups.length - 1)];
  const tone = TONE[tab % TONE.length];
  const pickTab = (i: number) => {
    setTab(i);
    setPill(0);
    setAll(false);
    setQ("");
  };
  // Kelompok besar dibuka bertahap: 6 kartu di HP, 10 di layar lebar, lalu tombol "Lihat semua".
  // Dilipat hanya kalau ada cukup banyak yang tersembunyi (tidak menyembunyikan 1-2 kartu saja).
  const n = g.people.length;
  const foldM = !all && n > MOBILE + 1;
  const foldD = !all && n > DESK + 2;
  const hideClass = (i: number) => (foldD && i >= DESK ? "hidden" : foldM && i >= MOBILE ? "flex max-sm:hidden" : "flex");

  const index = searchIndex(lang);
  const terms = norm(q).split(" ").filter(Boolean);
  const results = terms.length ? index.filter((e) => terms.every((w) => e.hay.includes(w))) : null;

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

          <div className="mt-7 flex w-full flex-col items-center gap-3 md:flex-row md:justify-center">
            <div role="tablist" aria-label={guru.tabsAria} className="relative grid w-full max-w-sm grid-cols-3 rounded-full bg-white p-1 shadow-[0_10px_30px_-18px_rgb(42_52_126/0.45)] ring-1 ring-paper-line">
              <span
                aria-hidden
                className={`absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-navy-900 shadow-md transition-[transform,opacity] duration-500 ease-brand ${results ? "opacity-30" : ""}`}
                style={{ transform: `translateX(${tab * 100}%)` }}
              />
              {guru.tabs.map((x, i) => (
                <button
                  key={x.key}
                  role="tab"
                  type="button"
                  id={`guru-tab-${x.key}`}
                  aria-selected={tab === i && !results}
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
                  className={`relative z-10 h-10 rounded-full px-1 font-display text-[14px] font-bold transition-colors duration-300 min-[360px]:px-3 min-[360px]:text-[15.5px] ${tab === i && !results ? "text-white" : "text-navy-700 hover:text-navy-900"}`}
                >
                  {x.label}
                </button>
              ))}
            </div>

            {/* Cari guru: nama, kelas (4A), atau mapel */}
            <div role="search" className="relative w-full max-w-sm md:max-w-[17rem]">
              <label htmlFor="guru-cari" className="sr-only">{guru.searchLabel}</label>
              <Search size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-700" />
              <input
                ref={input}
                id="guru-cari"
                type="search"
                name="guru-cari"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setAll(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && q) {
                    e.preventDefault();
                    setQ("");
                  }
                }}
                placeholder={guru.searchPlaceholder}
                className="h-12 w-full rounded-full bg-white pl-11 pr-11 text-[15.5px] text-navy-900 shadow-[0_10px_30px_-18px_rgb(42_52_126/0.45)] outline-none ring-1 ring-paper-line transition-shadow placeholder:text-navy-700/70 focus-visible:ring-2 focus-visible:ring-brand-600 [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => {
                    setQ("");
                    input.current?.focus();
                  }}
                  aria-label={guru.searchClear}
                  className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-navy-700 transition hover:bg-paper hover:text-navy-900"
                >
                  <X size={18} aria-hidden />
                </button>
              )}
            </div>
          </div>
          <p aria-live="polite" className="sr-only">
            {results ? (results.length ? guru.searchCount.replace("{n}", String(results.length)) : guru.searchEmpty.replace("{q}", q.trim())) : ""}
          </p>
        </div>

        {results ? (
          <div id="guru-hasil" className="mt-8">
            {results.length ? (
              <>
                <p className="text-center text-[15px] font-semibold text-navy-700">{guru.searchCount.replace("{n}", String(results.length))}</p>
                <ul key={terms.join(" ")} className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-6 sm:gap-x-5">
                  {results.map((e, i) => (
                    <Card key={e.p.name} p={{ ...e.p, role: e.roles.join(", ") }} tone={TONE[e.tone % TONE.length]} photoSoon={guru.photoSoon} className="flex" delay={Math.min(i, 9) * 40} />
                  ))}
                </ul>
              </>
            ) : (
              <div className="mx-auto flex max-w-md flex-col items-center rounded-[1.6rem] bg-white px-6 py-8 text-center ring-1 ring-paper-line">
                <Toy name="telescope" className="h-auto w-20" />
                <p className="mt-3 text-[16px] font-semibold text-navy-900">{guru.searchEmpty.replace("{q}", q.trim())}</p>
                <p className="mt-1 text-[14.5px] text-navy-700">{guru.searchHint}</p>
                <button
                  type="button"
                  onClick={() => {
                    setQ("");
                    input.current?.focus();
                  }}
                  className="mt-4 inline-flex min-h-11 items-center rounded-full bg-navy-900 px-5 font-display text-[15px] font-bold text-white transition hover:bg-navy-800"
                >
                  {guru.searchClear}
                </button>
              </div>
            )}
          </div>
        ) : (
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
                <Card
                  key={i}
                  p={p}
                  tone={tone}
                  photoSoon={guru.photoSoon}
                  className={hideClass(i)}
                  delay={(all ? Math.max(0, i - (n > DESK + 2 ? DESK : MOBILE)) : Math.min(i, 9)) * 50}
                />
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
        )}
      </div>
    </section>
  );
}
