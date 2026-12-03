"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { Rich } from "./Rich";
import { Words } from "./Words";

// Testimoni (gabungan dua referensi): deretan potret yang tingginya berbeda; potret aktif mengembang berwarna,
// yang lain hitam-putih. Di sampingnya: bintang, kalimat sorotan besar, kutipan lengkap, garis pendek, nama & peran.
// Berganti otomatis tiap 7 dtk saat terlihat; berhenti saat disorot/difokus, dan berhenti seterusnya setelah pengunjung memilih.
// Semua panel teks ditumpuk di satu sel grid, jadi tinggi tidak melompat saat berganti. Isi: `testimoni` di content/*.ts.
const AUTOPLAY = 7000;
const IDLE_H = ["h-[7rem] lg:h-[10rem]", "h-[8.5rem] lg:h-[12.5rem]", "h-[7.5rem] lg:h-[11rem]", "h-[8rem] lg:h-[12rem]"];

export function Testimoni({ lang }: { lang: Lang }) {
  const ui = getT(lang).testimoni;
  const items = ui.items;
  const n = items.length;
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [open, setOpen] = useState(false); // kutipan lengkap di ponsel
  const sec = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (sec.current) io.observe(sec.current);
    return () => {
      mq.removeEventListener("change", on);
      io.disconnect();
    };
  }, []);

  const running = auto && !hold && inView && !reduced;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), AUTOPLAY);
    return () => clearTimeout(t);
  }, [running, i, n]);

  const choose = (k: number) => {
    setAuto(false);
    setOpen(false);
    setI(((k % n) + n) % n);
  };

  // Geser jari: kiri = berikutnya, kanan = sebelumnya
  const touchX = useRef<number | null>(null);

  return (
    <section
      ref={sec}
      id="testimoni"
      aria-labelledby="testimoni-title"
      className="relative isolate overflow-hidden px-5 py-16 sm:px-8 lg:py-24"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHold(false)}
    >
      <div aria-hidden className="dot-field absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_60%,black,transparent_75%)]" />

      <div className="mx-auto w-full max-w-[78rem]">
        <h2 id="testimoni-title" className="h-section max-w-3xl">
          <Words text={ui.title} />
        </h2>

        <div
          className="mt-10 grid items-end gap-8 lg:mt-12 xl:grid-cols-[auto_minmax(0,1fr)] xl:gap-14"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) choose(i + (dx < 0 ? 1 : -1));
          }}
        >
          {/* Deretan potret */}
          <div role="tablist" aria-label={ui.pick} className="flex items-end gap-2.5 sm:gap-3.5">
            {items.map((t, k) => {
              const on = k === i;
              return (
                <button
                  key={t.name}
                  ref={(el) => { tabs.current[k] = el; }}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`testi-panel-${k}`}
                  id={`testi-tab-${k}`}
                  tabIndex={on ? 0 : -1}
                  aria-label={ui.item.replace("{n}", String(k + 1)).replace("{p}", t.name)}
                  onClick={() => choose(k)}
                  onKeyDown={(e) => {
                    const to = e.key === "ArrowRight" ? k + 1 : e.key === "ArrowLeft" ? k - 1 : null;
                    if (to === null) return;
                    e.preventDefault();
                    const m = (to + n) % n;
                    choose(m);
                    tabs.current[m]?.focus();
                  }}
                  className={`group relative isolate shrink-0 overflow-hidden transition-[width,height,border-radius,box-shadow] duration-700 ease-brand ${
                    on
                      ? "h-[17rem] w-[min(13rem,46vw)] rounded-[1.75rem] shadow-lift sm:h-[22rem] sm:w-[17rem] xl:h-[clamp(22rem,30vw,27rem)] xl:w-[clamp(17rem,24vw,21rem)]"
                      : `${IDLE_H[k % IDLE_H.length]} w-[2.75rem] rounded-full sm:w-[4rem] lg:w-[5rem]`
                  }`}
                >
                  <span className={`absolute inset-0 -z-10 transition-[filter,scale] duration-700 ${on ? "grayscale-0" : "scale-110 grayscale group-hover:grayscale-[0.4]"}`}>
                    {t.photo ? (
                      <Photo src={t.photo} alt="" label={ui.photoLabel} sizes="(min-width:1024px) 21rem, 52vw" />
                    ) : (
                      <span className="grid size-full place-items-center bg-brand-100 font-display text-4xl font-bold text-brand-600">{t.name.replace(/^(dr\.|Dr\.)\s*/, "").charAt(0)}</span>
                    )}
                  </span>
                  {/* Progres pergantian otomatis */}
                  {on && running && (
                    <span aria-hidden className="absolute inset-x-4 bottom-4 h-1 overflow-hidden rounded-full bg-white/35">
                      <span key={i} className="bar-fill block h-full rounded-full bg-white" style={{ animationDuration: `${AUTOPLAY}ms` }} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Teks: semua panel ditumpuk agar tinggi stabil */}
          <div className="min-w-0">
            <div className="grid">
              {items.map((t, k) => {
                const on = k === i;
                return (
                  <figure
                    key={t.name}
                    id={`testi-panel-${k}`}
                    role="tabpanel"
                    aria-labelledby={`testi-tab-${k}`}
                    inert={!on}
                    className={`[grid-area:1/1] transition-[opacity,translate] duration-500 ease-brand ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
                  >
                    <div aria-hidden className="flex gap-1 text-gold-400">
                      {Array.from({ length: 5 }, (_, s) => <Star key={s} size={22} fill="currentColor" strokeWidth={0} />)}
                    </div>
                    <blockquote className="mt-5">
                      <p className="font-display text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.025em] text-navy-900 sm:text-[2.1rem] lg:text-[2.4rem]">
                        <Rich text={`“${t.highlight}”`} strong="font-bold text-brand-600" />
                      </p>
                      <p id={`testi-full-${k}`} className={`mt-5 max-w-[40rem] text-[15.5px] leading-relaxed text-navy-700 lg:block ${on && open ? "" : "max-lg:line-clamp-3"}`}>
                        {t.quote}
                      </p>
                      <button
                        type="button"
                        aria-expanded={on && open}
                        aria-controls={`testi-full-${k}`}
                        onClick={() => setOpen((o) => !o)}
                        className="mt-2 inline-flex min-h-10 items-center text-[15px] font-semibold text-brand-700 lg:hidden"
                      >
                        {on && open ? ui.close : ui.readMore}
                      </button>
                    </blockquote>
                    <span aria-hidden className="mt-6 block h-0.5 w-12 rounded-full bg-brand-300" />
                    <figcaption className="mt-5">
                      <p className="text-[17px] font-semibold leading-snug text-navy-900">{t.name}</p>
                      <p className="mt-1 text-[14.5px] leading-snug text-navy-700">{t.persona}</p>
                      <p className="mt-0.5 text-[14px] text-navy-700/80">{t.note}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-2">
              <button type="button" onClick={() => choose(i - 1)} aria-label={ui.prev} className="grid size-11 place-items-center rounded-full bg-white text-navy-900 ring-1 ring-paper-line transition hover:bg-brand-50">
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button type="button" onClick={() => choose(i + 1)} aria-label={ui.next} className="grid size-11 place-items-center rounded-full bg-white text-navy-900 ring-1 ring-paper-line transition hover:bg-brand-50">
                <ChevronRight size={20} aria-hidden />
              </button>
              <p className="ml-2 text-[14px] font-semibold tabular-nums text-navy-700" aria-live="polite">{i + 1} / {n}</p>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setAuto((a) => !a)}
                  aria-pressed={!auto}
                  aria-label={auto ? ui.pause : ui.play}
                  className="ml-auto grid size-11 place-items-center rounded-full text-navy-700 transition hover:bg-paper"
                >
                  {auto ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
