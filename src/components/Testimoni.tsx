"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { Rich } from "./Rich";
import { Sparkle } from "./space/Art";
import { ALIEN_SEQ, Sprite } from "./space/Sprite";
import { Toy } from "./space/Toy";
import { Words } from "./Words";

/*
  Testimoni gaya TK: deretan potret di TENGAH; potret aktif mengembang (berwarna), lainnya kapsul kecil hitam-putih.
  Kartu kutipan ikut BARIS (tidak melayang): slotnya melebar di samping potret aktif sehingga potret lain bergeser,
  tidak pernah tertutup. Di kanan bila potret aktif di paruh kiri, di kiri bila di paruh kanan.
  Bentuk potret selalu kapsul/oval (aktif maupun tidak), jadi tidak berubah jadi kotak saat dipilih.
  Ukuran dibuat muat satu layar laptop. Ganti otomatis tiap 7 dtk saat terlihat; berhenti saat disorot/difokus
  dan berhenti seterusnya setelah pengunjung memilih. Bintang lima = hiasan.
*/
const AUTOPLAY = 7000;
const IW = 72; // lebar potret tidak aktif
const AW = 270; // lebar potret aktif
const AH = 350; // tinggi potret aktif
const GAP = 18;
const TW = 380; // lebar kartu teks
const IDLE_H = [118, 104, 126, 110];

export function Testimoni({ lang }: { lang: Lang }) {
  const ui = getT(lang).testimoni;
  const items = ui.items;
  const n = items.length;
  const split = Math.floor((n - 1) / 2); // indeks <= split: teks di kanan
  const [i, setI] = useState(Math.min(1, n - 1));
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [open, setOpen] = useState(false);
  const sec = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mtabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    if (sec.current) io.observe(sec.current);
    return () => {
      mq.removeEventListener("change", on);
      io.disconnect();
    };
  }, []);

  const running = auto && !hold && !open && inView && !reduced;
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
  const onKey = (e: React.KeyboardEvent, k: number, mobile: boolean) => {
    const to = e.key === "ArrowRight" ? k + 1 : e.key === "ArrowLeft" ? k - 1 : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const m = (to + n) % n;
    choose(m);
    (mobile ? mtabs : tabs).current[m]?.focus();
  };

  const a = items[i];
  const rowW = (n - 1) * (IW + GAP) + AW + GAP + TW + GAP;
  // busur kubah: makin jauh dari potret aktif makin turun dan miring keluar
  const arc = (k: number) => {
    const o = Math.max(-3, Math.min(3, k - i));
    return `translateY(${o * o * 4}px) rotate(${o * 2}deg)`;
  };

  const card = (t: (typeof items)[number], k: number, { className = "", clamp = false, compact = false }: { className?: string; clamp?: boolean; compact?: boolean } = {}) => (
    <figure key={k} className={`fade-in relative m-0 rounded-[2rem] bg-white text-left shadow-[0_6px_0_0_#e3eafb,0_30px_50px_-30px_rgb(27_37_89/0.4)] ${compact ? "p-5" : "p-6 sm:p-7"} ${className}`}>
      <div className="flex items-center justify-between">
        <span aria-hidden className="font-display text-6xl font-black leading-[0.6] text-brand-200">&ldquo;</span>
        <div aria-hidden className="flex gap-0.5 text-gold-400">
          {Array.from({ length: 5 }, (_, s) => <Star key={s} size={18} fill="currentColor" strokeWidth={0} />)}
        </div>
      </div>
      <blockquote className="mt-3">
        <p className={`font-display font-bold leading-snug text-navy-900 ${compact ? "text-[1.2rem]" : "text-[1.3rem] sm:text-[1.45rem]"}`}>
          <Rich text={t.highlight} strong="text-brand-600" />
        </p>
        <p id={`testi-full-${compact ? "d" : "m"}-${k}`} className={`mt-2 text-[14px] leading-relaxed text-navy-700 ${(compact || clamp) && !open ? (compact ? "line-clamp-3" : "line-clamp-3") : ""}`}>{t.quote}</p>
        {(clamp || compact) && (
          <button type="button" aria-expanded={open} aria-controls={`testi-full-${compact ? "d" : "m"}-${k}`} onClick={() => setOpen((o) => !o)} className={`inline-flex items-center font-semibold text-brand-700 ${compact ? "min-h-8 text-[14px]" : "mt-1 min-h-10 text-[14.5px]"}`}>
            {open ? ui.close : ui.readMore}
          </button>
        )}
      </blockquote>
      <figcaption className={`border-t border-paper-line ${compact ? "mt-3 pt-3" : "mt-4 pt-4"}`}>
        <p className="font-display text-[16.5px] font-bold leading-snug text-navy-900">{t.name}</p>
        <p className="mt-0.5 text-[13.5px] leading-snug text-brand-700">{t.persona}</p>
        <p className="text-[13px] text-navy-700">{t.note}</p>
      </figcaption>
    </figure>
  );

  const controls = () => (
    <div className="flex items-center justify-center gap-3">
      <button type="button" onClick={() => choose(i - 1)} aria-label={ui.prev} className="grid size-11 place-items-center rounded-full bg-white text-navy-900 shadow-[0_4px_0_0_#e3eafb] ring-1 ring-paper-line transition hover:-translate-y-0.5 hover:bg-brand-50">
        <ChevronLeft size={20} aria-hidden />
      </button>
      <p className="min-w-[4rem] text-center text-[14px] font-semibold tabular-nums text-navy-700" aria-live="polite">{i + 1} / {n}</p>
      <button type="button" onClick={() => choose(i + 1)} aria-label={ui.next} className="grid size-11 place-items-center rounded-full bg-white text-navy-900 shadow-[0_4px_0_0_#e3eafb] ring-1 ring-paper-line transition hover:-translate-y-0.5 hover:bg-brand-50">
        <ChevronRight size={20} aria-hidden />
      </button>
      {!reduced && (
        <button type="button" onClick={() => setAuto((x) => !x)} aria-pressed={!auto} aria-label={auto ? ui.pause : ui.play} className="grid size-11 place-items-center rounded-full text-navy-700 transition hover:bg-white">
          {auto ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
        </button>
      )}
    </div>
  );

  return (
    <section
      ref={sec}
      id="testimoni"
      aria-labelledby="testimoni-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#eef8ff_0%,#f7fbff_60%,#ffffff_100%)] px-5 pb-14 pt-12 sm:px-8 lg:pb-16 lg:pt-14"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHold(false)}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-field absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_55%,black,transparent_80%)]" />
        <Toy name="star" className="bob absolute left-2 top-40 hidden w-16 sm:block lg:bottom-8 lg:left-[3%] lg:top-auto lg:w-20 h-auto" style={{ "--dur": "11s", "--r": "10deg" } as React.CSSProperties} />
        <div className="absolute -right-6 bottom-10 hidden w-40 rotate-[-8deg] lg:block xl:right-[3%]">
          <div className="bob" style={{ "--dur": "6s", "--b": "-10px" } as React.CSSProperties}><Sprite src="/sprites/alien.webp" frames={8} w={298} h={260} seq={ALIEN_SEQ} className="w-full" /></div>
        </div>
        <Sparkle className="twinkle absolute left-[30%] top-10 w-4" color="#ffc83a" />
        <Sparkle className="twinkle absolute right-[26%] top-24 w-5 [animation-delay:.9s]" color="#ffc93c" />
      </div>

      <div className="mx-auto w-full max-w-[78rem]">
        <h2 id="testimoni-title" className="h-section text-center">
          <Words text={ui.title} />
        </h2>

        {/* Desktop lebar: deretan potret di tengah; kartu kutipan menempati slot yang melebar di samping potret aktif */}
        <div className="mx-auto mt-8 hidden min-h-[24rem] items-center xl:flex" style={{ width: rowW }}>
          {items.map((t, k) => {
            const on = k === i;
            const side = k <= split ? "right" : "left"; // posisi kartu terhadap potret
            const portrait = (
              <button
                key="p"
                ref={(el) => { tabs.current[k] = el; }}
                type="button"
                aria-pressed={on}
                aria-controls={on ? "testi-panel" : undefined}
                aria-label={ui.item.replace("{n}", String(k + 1)).replace("{p}", t.name)}
                onClick={() => choose(k)}
                onKeyDown={(e) => onKey(e, k, false)}
                style={{ transform: arc(k), marginInline: GAP / 2 }}
                className="group relative isolate block shrink-0 rounded-full transition-transform duration-500 ease-out"
              >
                <span aria-hidden className={`absolute -inset-2 -z-10 rounded-full bg-gradient-to-br from-brand-200 to-[#ffd2bd] blur-xl transition-opacity duration-500 ${on ? "opacity-70" : "opacity-0"}`} />
                <span
                  className={`relative block overflow-hidden rounded-full shadow-md transition-[width,height,filter,opacity] duration-500 ease-out ${on ? "border-4 border-white" : "grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0"}`}
                  style={{ width: on ? AW : IW, height: on ? AH : IDLE_H[k % IDLE_H.length] }}
                >
                  <Photo src={t.photo} alt="" label={ui.photoLabel} sizes="300px" />
                </span>
              </button>
            );
            const slot = (
              <div
                key="s"
                id={on ? "testi-panel" : undefined}
                role={on ? "region" : undefined}
                aria-label={on ? t.name : undefined}
                aria-hidden={!on}
                inert={!on}
                className={`flex shrink-0 overflow-hidden py-6 transition-[width,opacity] duration-[650ms] ease-[cubic-bezier(.2,.8,.2,1)] ${side === "right" ? "justify-start" : "justify-end"} ${on ? "opacity-100" : "opacity-0"}`}
                style={{ width: on ? TW + GAP : 0 }}
              >
                <div className="relative shrink-0" style={{ width: TW, marginInline: side === "right" ? `${GAP}px 0` : `0 ${GAP}px` }}>
                  <span aria-hidden className={`absolute top-16 z-10 size-6 rotate-45 rounded-[4px] bg-white ${side === "right" ? "-left-2.5" : "-right-2.5"}`} />
                  {card(t, k, { compact: true })}
                </div>
              </div>
            );
            return (
              <div key={t.name} className="flex items-center">
                {side === "right" ? <>{portrait}{slot}</> : <>{slot}{portrait}</>}
              </div>
            );
          })}
        </div>
        <div className="mt-6 hidden xl:block">{controls()}</div>

        {/* Ponsel & tablet: potret aktif, deretan kapsul kecil, kartu di bawah */}
        <div className="mt-8 xl:hidden">
          <div className="relative isolate mx-auto h-[19rem] w-[15rem] overflow-hidden rounded-full border-4 border-white shadow-lift sm:h-[22rem] sm:w-[17rem]">
            <Photo key={i} src={a.photo} alt="" label={ui.photoLabel} sizes="17rem" className="fade-in" />
          </div>
          <div role="tablist" aria-label={ui.pick} className="mt-5 flex items-end justify-center gap-3">
            {items.map((t, k) => {
              const on = k === i;
              return (
                <button
                  key={t.name}
                  ref={(el) => { mtabs.current[k] = el; }}
                  type="button"
                  role="tab"
                  id={`testi-mtab-${k}`}
                  aria-selected={on}
                  aria-controls="testi-panel-m"
                  aria-label={ui.item.replace("{n}", String(k + 1)).replace("{p}", t.name)}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(k)}
                  onKeyDown={(e) => onKey(e, k, true)}
                  className={`relative h-16 w-11 overflow-hidden rounded-full transition ${on ? "ring-4 ring-brand-500" : "grayscale opacity-70"}`}
                >
                  <Photo src={t.photo} alt="" label={ui.photoLabel} sizes="44px" />
                </button>
              );
            })}
          </div>
          <div id="testi-panel-m" role="tabpanel" aria-labelledby={`testi-mtab-${i}`} className="mx-auto mt-6 max-w-xl">{card(a, i, { clamp: true })}</div>
          <div className="mt-5">{controls()}</div>
        </div>
      </div>
    </section>
  );
}
