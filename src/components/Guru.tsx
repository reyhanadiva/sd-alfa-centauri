"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GalleryHorizontal, LayoutGrid, Search, X } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { Sparkle } from "./space/Art";
import { Sprite, WAVE_SEQ } from "./space/Sprite";
import { Toy } from "./space/Toy";
import { Words } from "./Words";

/*
  Guru & staf (Des 2026, mengikuti pola situs TK & English Now):
  - Tiga tab (Manajemen, Guru, Staf). Tab yang punya beberapa kelompok memakai PIL KELOMPOK (Guru Kelas /
    Guru Mapel / Guru LSSC; TU, IT, Caraka, Security), di kedua tampilan, supaya daftar tidak memanjang ke bawah.
  - Tampilan GESER (kartu berjalan pelan, bisa ditarik, berhenti saat disorot, hanya bergerak saat terlihat) atau
    GRID. Kelompok kecil (≤ 5 orang) ditampilkan sebagai satu baris diam di tengah, tidak berjalan.
  - Kartu = "kartu kru": jendela foto 4:5 yang besar (potret setengah badan, wajah ±2x lebih besar dari versi
    helm bundar) dengan bingkai warna kelompok, langit biru di belakang, nama dan jabatan di bawah.
  - Cari: nama, kelas ("4A"), atau mapel; hasil dari semua tab sekaligus (satu kartu per orang, jabatan digabung).
  - "Kurangi gerakan": tampilan geser menjadi daftar biasa yang bisa digulir ke samping (tidak berjalan sendiri).
  Data: content/guru-data.ts (dibuat dari spreadsheet oleh scripts/guru_data.py). Foto: scripts/guru_portrait.py.
*/

// Bingkai jendela, pita kartu, dan pil per kelompok
const TONE = {
  yellow: { ring: "linear-gradient(145deg,#ffe08a,#ffc83a 55%,#f2a900)", bar: "bg-toy-yellow", pill: "ring-toy-yellow" },
  red: { ring: "linear-gradient(145deg,#ffb3ad,#ef3b36 55%,#c4231f)", bar: "bg-toy-red", pill: "ring-toy-red" },
  logo: { ring: "linear-gradient(145deg,#bcd3ff,#4a84f8 55%,#2f63d6)", bar: "bg-logo", pill: "ring-logo" },
  green: { ring: "linear-gradient(145deg,#b9ecc3,#43b85c 55%,#1f7a3a)", bar: "bg-toy-green", pill: "ring-toy-green" },
  orange: { ring: "linear-gradient(145deg,#ffd0ad,#ff8a3d 55%,#d4621a)", bar: "bg-toy-orange", pill: "ring-toy-orange" },
  sky: { ring: "linear-gradient(145deg,#c4e8ff,#48b9f2 55%,#1a6fd1)", bar: "bg-toy-sky", pill: "ring-toy-sky" },
};
type ToneKey = keyof typeof TONE;
// [tab][kelompok]
const GROUP_TONE: ToneKey[][] = [["yellow"], ["red", "logo", "green"], ["sky", "orange", "green", "red"]];
const toneOf = (tab: number, group: number): ToneKey => GROUP_TONE[tab]?.[group] ?? GROUP_TONE[tab]?.[0] ?? "logo";

const norm = (s: string) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

type Person = { name: string; role: string; photo?: string };
type Card = Person & { tone: ToneKey };

// Indeks pencarian per bahasa (dihitung sekali)
type Entry = { card: Card; hay: string };
const INDEX = new Map<Lang, Entry[]>();
function searchIndex(lang: Lang): Entry[] {
  const hit = INDEX.get(lang);
  if (hit) return hit;
  const m = new Map<string, Entry>();
  getT(lang).guru.tabs.forEach((tb, ti) =>
    tb.groups.forEach((gr, gi) =>
      gr.people.forEach((p) => {
        const e = m.get(p.name) ?? { card: { ...p, tone: toneOf(ti, gi) }, hay: norm(p.name) };
        if (!e.card.role.split(", ").includes(p.role)) e.card = { ...e.card, role: `${e.card.role}, ${p.role}` };
        e.hay += " " + norm(`${p.role} ${gr.label} ${tb.label}`);
        m.set(p.name, e);
      }),
    ),
  );
  const out = [...m.values()];
  INDEX.set(lang, out);
  return out;
}

// Bintang kecil di langit jendela (CSS saja, tanpa gambar)
const WINDOW_SKY =
  "radial-gradient(circle at 14% 12%,#fff 0 1.6px,transparent 2.2px),radial-gradient(circle at 84% 20%,#fff 0 1.2px,transparent 1.8px),radial-gradient(circle at 70% 7%,#ffe08a 0 1.4px,transparent 2px),radial-gradient(circle at 26% 30%,#fff 0 1px,transparent 1.6px),linear-gradient(172deg,#2f63d6 0%,#48b9f2 55%,#cdeeff 100%)";

function PersonCard({ p, photoSoon, tilt = 0, hidden = false, className = "" }: { p: Card; photoSoon: string; tilt?: number; hidden?: boolean; className?: string }) {
  const tone = TONE[p.tone];
  return (
    <li className={className} aria-hidden={hidden || undefined}>
      <div
        className="group relative flex h-full w-full flex-col rounded-[1.75rem] bg-white p-2 pb-5 text-center shadow-[0_6px_0_0_#e3ecf7,0_18px_36px_-24px_rgb(42_52_126/0.5)] ring-1 ring-paper-line transition-[translate,rotate] duration-500 ease-brand hover:-translate-y-1.5 hover:!rotate-0"
        style={{ rotate: `${tilt}deg` }}
      >
        {/* jendela kru: bingkai warna kelompok, langit di belakang, potret setengah badan */}
        <div className="relative rounded-[1.4rem] p-[5px] shadow-[inset_0_-3px_0_rgb(0_0_0/0.12)]" style={{ background: tone.ring }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem]" style={{ background: WINDOW_SKY }}>
            <span aria-hidden className="absolute -bottom-[62%] left-1/2 aspect-square w-[150%] -translate-x-1/2 rounded-full bg-white/25" />
            {p.photo ? (
              <Photo
                src={p.photo}
                alt={hidden ? "" : p.name}
                label={p.role}
                sizes="(min-width: 640px) 13rem, 45vw"
                decorative={hidden}
                className="origin-bottom transition-transform duration-500 ease-brand group-hover:scale-[1.04]"
              />
            ) : (
              <span className="absolute inset-x-3 bottom-[40%] rounded-full bg-white/85 py-1 text-[12px] font-semibold text-navy-900">{photoSoon}</span>
            )}
          </div>
          <Sparkle className="absolute -right-2 -top-2 w-6 drop-shadow-sm" color="#fff" />
        </div>
        <p className="mt-3 px-2 font-display text-[16px] font-bold leading-snug text-navy-900">{p.name}</p>
        <p className="mt-0.5 px-2 text-[13.5px] leading-snug text-navy-700">{p.role}</p>
        <span aria-hidden className={`absolute inset-x-10 bottom-0 h-1 rounded-t-full ${tone.bar}`} />
      </div>
    </li>
  );
}

const SPEED = 0.035; // px per milidetik (±35 px/detik), sama dengan situs TK
const RM = "(prefers-reduced-motion: reduce)";
const subReduce = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const TILTS = [-1.5, 1.2, -1, 1.5, -1.2, 1];
const SMALL = 5; // kelompok sekecil ini tampil sebagai satu baris diam, tidak berjalan
// lebar kartu di grid/baris: 2 kolom di ponsel, lalu lebar tetap supaya baris terakhir tetap di tengah
const CARD_W = "w-[calc(50%-0.5rem)] sm:w-[12.25rem] lg:w-[13rem]";

/** Deret kartu berjalan tanpa henti, bisa ditarik; daftar ditulis dua kali agar putarannya tanpa putus. */
function Marquee({ people, photoSoon, label }: { people: Card[]; photoSoon: string; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const x = useRef(0);
  const half = useRef(0);
  const hover = useRef(false);
  const drag = useRef<{ sx: number; sy: number; from: number; on: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const reduce = useSyncExternalStore(subReduce, () => window.matchMedia(RM).matches, () => false);

  const place = (v: number) => {
    const h = half.current;
    x.current = h ? ((v % h) - h) % h : v;
    if (track.current) track.current.style.transform = `translate3d(${x.current}px,0,0)`;
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  useEffect(() => {
    const el = track.current;
    if (!el || reduce) return;
    const measure = () => {
      half.current = el.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    let raf = 0;
    let last = 0;
    let visible = false;
    const tick = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 16;
      last = t;
      const h = half.current;
      if (h && !hover.current && !drag.current && !document.hidden) {
        x.current = (((x.current - SPEED * dt) % h) - h) % h;
        el.style.transform = `translate3d(${x.current}px,0,0)`;
      }
      if (visible) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        last = 0;
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [people, reduce]);

  if (reduce) {
    return (
      // bisa digulir ke samping dengan keyboard juga (fokus pada daftar, lalu panah kiri/kanan)
      <ul tabIndex={0} aria-label={label} className="flex snap-x gap-4 overflow-x-auto rounded-2xl px-5 pb-6 pt-4 outline-none focus-visible:ring-2 focus-visible:ring-logo-ink sm:px-8">
        {people.map((p) => (
          <PersonCard key={p.name} p={p} photoSoon={photoSoon} className="w-[11.5rem] shrink-0 snap-start sm:w-[12.5rem]" />
        ))}
      </ul>
    );
  }

  return (
    <div
      className={`touch-pan-y select-none overflow-hidden pb-8 pt-4 [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      onMouseEnter={() => {
        hover.current = true;
      }}
      onMouseLeave={() => {
        hover.current = false;
        endDrag();
      }}
      onPointerDown={(e) => {
        drag.current = { sx: e.clientX, sy: e.clientY, from: x.current, on: false };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.sx;
        if (!d.on) {
          // gerakan dominan vertikal di layar sentuh = menggulir halaman, bukan menarik kartu
          if (Math.abs(dx) < 6 || Math.abs(e.clientY - d.sy) > Math.abs(dx)) return;
          d.on = true;
          setDragging(true);
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }
        place(d.from + dx);
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <ul ref={track} className="flex w-max will-change-transform">
        {[0, 1].map((copy) =>
          people.map((p, i) => (
            <PersonCard
              key={`${copy}-${p.name}`}
              p={p}
              photoSoon={photoSoon}
              hidden={copy === 1}
              tilt={TILTS[(i + copy * people.length) % TILTS.length]}
              className="w-[11.5rem] shrink-0 pr-4 sm:w-[13.25rem] sm:pr-5"
            />
          )),
        )}
      </ul>
    </div>
  );
}

export function Guru({ lang }: { lang: Lang }) {
  const { guru } = getT(lang);
  const [tab, setTab] = useState(0);
  const [group, setGroup] = useState(0);
  const [view, setView] = useState<"slide" | "grid">("slide");
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const t = guru.tabs[tab];
  const g = t.groups[group] ?? t.groups[0];
  const people: Card[] = g.people.map((p) => ({ ...p, tone: toneOf(tab, group) }));
  const pickTab = (i: number) => {
    setTab(i);
    setGroup(0);
    setQ("");
  };
  const index = searchIndex(lang);
  const terms = norm(q).split(" ").filter(Boolean);
  const results = terms.length ? index.filter((e) => terms.every((w) => e.hay.includes(w))) : null;
  const clear = () => {
    setQ("");
    input.current?.focus();
  };

  return (
    <section id="guru" aria-labelledby="guru-title" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f2fbf3_0%,#fffdf6_50%,#fff9ec_100%)] pb-16 pt-24 lg:pb-20 lg:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[5%] top-24 hidden lg:block">
          <div className="bob w-24" style={{ "--dur": "7s", "--b": "-12px", "--r": "-6deg" } as React.CSSProperties}><Sprite src="/sprites/astronaut-wave.webp" frames={6} w={207} h={300} seq={WAVE_SEQ} className="w-full" /></div>
        </div>
        {/* benda sekolah mainan (t11): papan tulis di kiri atas, tumpukan buku + apel di kanan bawah */}
        <div className="absolute left-[4%] top-28 hidden w-20 -rotate-6 md:block lg:left-[7%] lg:w-24">
          <Toy name="chalkboard" sizes="96px" className="bob h-auto w-full" style={{ "--dur": "7s", "--b": "-6px", "--r": "-2deg" } as React.CSSProperties} />
        </div>
        <div className="absolute bottom-10 right-[4%] hidden w-20 rotate-3 lg:block xl:right-[6%]">
          <Toy name="books" sizes="80px" className="h-auto w-full" />
        </div>
        <div className="absolute bottom-14 left-[5%] hidden w-14 -rotate-12 xl:block">
          <Toy name="pencils" sizes="56px" className="h-auto w-full" />
        </div>
        <Sparkle className="twinkle absolute left-[36%] top-20 w-4" color="#48b9f2" />
        <Sparkle className="twinkle absolute right-[22%] bottom-24 w-5 [animation-delay:.8s]" color="#ffc93c" />
      </div>

      <div className="mx-auto w-full max-w-[78rem] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <h2 id="guru-title" className="h-section">
            <Words text={guru.title} />
          </h2>
          <p className="mt-3 max-w-lg text-balance text-[17px] text-navy-700">{guru.sub}</p>

          {/* Baris 1: tab + pilihan tampilan (geser / grid) */}
          <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3">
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

            <div role="group" aria-label={guru.viewAria} className="relative grid grid-cols-2 rounded-full bg-white p-1 shadow-[0_10px_30px_-18px_rgb(42_52_126/0.45)] ring-1 ring-paper-line">
              <span
                aria-hidden
                className="absolute inset-y-1 left-1 w-10 rounded-full bg-navy-900 shadow-md transition-transform duration-300 ease-brand"
                style={{ transform: `translateX(${view === "grid" ? 100 : 0}%)` }}
              />
              {([
                ["slide", guru.viewSlide, GalleryHorizontal],
                ["grid", guru.viewGrid, LayoutGrid],
              ] as const).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  title={label}
                  onClick={() => {
                    setView(id);
                    setQ("");
                  }}
                  className={`relative z-10 grid size-10 place-items-center rounded-full transition-colors duration-300 ${view === id ? "text-white" : "text-navy-700 hover:text-navy-900"}`}
                >
                  <Icon size={19} aria-hidden />
                  <span className="sr-only">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Baris 2: cari, lebar penuh supaya petunjuknya terbaca utuh */}
          <div role="search" className="relative mt-3 w-full max-w-[30rem]">
            <label htmlFor="guru-cari" className="sr-only">{guru.searchLabel}</label>
            <Search size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-logo-ink" />
            <input
              ref={input}
              id="guru-cari"
              type="search"
              name="guru-cari"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && q) {
                  e.preventDefault();
                  setQ("");
                }
              }}
              placeholder={guru.searchPlaceholder}
              className={`h-12 w-full rounded-full bg-white pl-11 text-[15.5px] ${q ? "pr-11" : "pr-4"} text-navy-900 shadow-[0_10px_30px_-18px_rgb(42_52_126/0.45)] outline-none ring-2 ring-logo-soft transition-shadow placeholder:text-navy-700 focus-visible:ring-logo-ink [&::-webkit-search-cancel-button]:hidden`}
            />
            {q && (
              <button type="button" onClick={clear} aria-label={guru.searchClear} className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-navy-700 transition hover:bg-paper hover:text-navy-900">
                <X size={18} aria-hidden />
              </button>
            )}
          </div>
          <p aria-live="polite" className="sr-only">
            {results ? (results.length ? guru.searchCount.replace("{n}", String(results.length)) : guru.searchEmpty.replace("{q}", q.trim())) : ""}
          </p>
        </div>
      </div>

      {results ? (
        <div id="guru-hasil" className="mx-auto mt-8 w-full max-w-[78rem] px-5 sm:px-8">
          {results.length ? (
            <>
              <p className="text-center text-[15px] font-semibold text-navy-700">{guru.searchCount.replace("{n}", String(results.length))}</p>
              <ul key={terms.join(" ")} className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-5">
                {results.map((e) => (
                  <PersonCard key={e.card.name} p={e.card} photoSoon={guru.photoSoon} className={`animate-fade-up ${CARD_W}`} />
                ))}
              </ul>
            </>
          ) : (
            <div className="mx-auto flex max-w-md flex-col items-center rounded-[1.6rem] bg-white px-6 py-8 text-center ring-1 ring-paper-line">
              <Toy name="telescope" className="h-auto w-20" />
              <p className="mt-3 text-[16px] font-semibold text-navy-900">{guru.searchEmpty.replace("{q}", q.trim())}</p>
              <p className="mt-1 text-[14.5px] text-navy-700">{guru.searchHint}</p>
              <button type="button" onClick={clear} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-navy-900 px-5 font-display text-[15px] font-bold text-white transition hover:bg-navy-800">
                {guru.searchClear}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div id="guru-panel" role="tabpanel" aria-labelledby={`guru-tab-${t.key}`} className="mt-6 scroll-mt-28">
          {/* Pil kelompok: di kedua tampilan, supaya satu kelompok tampil sekaligus (tidak memanjang ke bawah) */}
          {t.groups.length > 1 && (
            <div role="group" aria-label={guru.groupsAria} className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 px-5">
              {t.groups.map((x, gi) => {
                const on = gi === group;
                return (
                  <button
                    key={x.label || gi}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setGroup(gi)}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 font-display text-[14.5px] font-bold transition-[background-color,color,box-shadow] duration-300 ${on ? `bg-white text-navy-900 shadow-[0_8px_20px_-12px_rgb(42_52_126/0.6)] ring-[2.5px] ${TONE[toneOf(tab, gi)].pill}` : "bg-white/60 text-navy-700 ring-1 ring-paper-line hover:bg-white hover:text-navy-900"}`}
                  >
                    <span aria-hidden className={`size-2.5 rounded-full ${TONE[toneOf(tab, gi)].bar}`} />
                    {x.label}
                    <span className="rounded-full bg-paper px-1.5 text-[12px] tabular-nums text-navy-700">{x.people.length}</span>
                  </button>
                );
              })}
            </div>
          )}

          {view === "slide" && people.length > SMALL ? (
            <>
              <Marquee key={`${t.key}-${group}`} people={people} photoSoon={guru.photoSoon} label={g.label || t.label} />
              <p className="-mt-2 text-center text-[13.5px] text-navy-700 max-sm:hidden">{guru.slideHint}</p>
            </>
          ) : (
            <ul key={`${view}-${t.key}-${group}`} className={`mx-auto flex w-full max-w-[78rem] flex-wrap justify-center gap-4 px-5 sm:gap-5 sm:px-8 ${view === "slide" ? "pb-8 pt-4" : "pt-6"}`}>
              {people.map((p, i) => (
                <PersonCard
                  key={p.name}
                  p={p}
                  photoSoon={guru.photoSoon}
                  tilt={view === "slide" ? TILTS[i % TILTS.length] : 0}
                  className={`animate-fade-up ${CARD_W}`}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
