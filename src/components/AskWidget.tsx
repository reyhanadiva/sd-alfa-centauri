"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircleMore, Send, X } from "lucide-react";
import { ToyStar } from "./space/Art";
import Image from "next/image";
import { getT, type Lang } from "@/lib/i18n";
import { Rich } from "./Rich";

type Link = { label: string; href: string };
type Msg = { from: "bot" | "me"; text: string; links?: Link[] };

// Asisten di kanan bawah. BUKAN AI dan tidak membaca tampilan halaman: pencocokan kata kunci sederhana ke daftar
// jawaban yang tersimpan di kamus bahasa (src/content/*.ts, bagian `assistant.kb`). Kalau tidak ketemu, dialihkan ke
// admin lewat WhatsApp (pertanyaan terisi otomatis). Tanpa backend. Menambah topik = menambah satu entri di kamus.
type Entry = { chip?: string; keys: string[]; text: string; links?: Link[] };

const clean = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim()} `;
function match(kb: Entry[], q: string) {
  const t = clean(q);
  let best: Entry | null = null;
  let top = 0;
  for (const e of kb) {
    const score = e.keys.reduce((n, k) => n + (t.includes(k.length < 4 ? ` ${k.trim()} ` : k) ? Math.min(3, 1 + k.length / 6) : 0), 0);
    if (score > top) { top = score; best = e; }
  }
  return best;
}

export function AskWidget({ lang }: { lang: Lang }) {
  const a = getT(lang).assistant;
  const kb: Entry[] = a.kb;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: a.greeting }]);
  const [q, setQ] = useState("");
  const [typing, setTyping] = useState(false);
  // Balon sapaan di atas tombol: muncul berkala & bergiliran (masukan Des 2026: boleh sedikit "mengganggu"),
  // maks. 4 kali per kunjungan, berhenti total setelah pengunjung menutupnya atau membuka asisten.
  const [bubble, setBubble] = useState(false);
  const [bi, setBi] = useState(0); // pertanyaan sapaan yang sedang tampil
  const quiet = useRef(false); // true setelah pengunjung menutup sapaan atau membuka asisten: tidak muncul lagi
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  // Ingat bahwa pengunjung sudah menutup sapaan / membuka asisten (per tab; aman bila penyimpanan diblokir).
  const remember = () => {
    try {
      sessionStorage.setItem("ask-quiet", "1");
    } catch {}
  };
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Pertama setelah 6 dtk, tampil 7 dtk, lalu muncul lagi tiap 25 dtk (HP: 40 dtk) dengan pertanyaan berikutnya,
    // paling banyak MAX_BUBBLES kali per kunjungan. Sapaan yang sudah ditutup tidak muncul lagi selama tab masih terbuka.
    const MAX_BUBBLES = 4;
    try {
      if (sessionStorage.getItem("ask-quiet") === "1") quiet.current = true;
    } catch {}
    const wide = window.matchMedia("(min-width: 640px)").matches;
    const every = wide ? 25000 : 40000;
    let n = 0;
    let hide: ReturnType<typeof setTimeout> | undefined;
    // Di bagian penutup (CTA + footer) tombol daftar/tanya sudah ada di layar: sapaan tidak muncul agar tidak
    // menutupi tombol-tombol itu (terutama di HP).
    let atCta = false;
    const cta = document.getElementById("spmb")?.parentElement; // CTA + footer
    const io = cta
      ? new IntersectionObserver(([e]) => {
          atCta = e.isIntersecting;
          if (atCta) setBubble(false);
        }, { rootMargin: "0px 0px -20% 0px" })
      : null;
    if (cta && io) io.observe(cta);
    // Elemen yang tidak boleh tertutup sapaan (mis. chip akreditasi di pojok kanan bawah hero, desktop): selama
    // terlihat, sapaan ditunda, lalu muncul sebentar setelah elemen itu lewat.
    const avoid = new Set<Element>();
    let pending = false;
    let later: ReturnType<typeof setTimeout> | undefined;
    const io2 = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) avoid.add(e.target);
        else avoid.delete(e.target);
      }
      if (avoid.size) setBubble(false);
      else if (pending) {
        pending = false;
        later = setTimeout(() => show(), 1500);
      }
    });
    document.querySelectorAll("[data-ask-avoid]").forEach((el) => io2.observe(el));
    const show = () => {
      if (quiet.current || document.hidden || atCta) return;
      if (n >= MAX_BUBBLES) {
        clearInterval(loop);
        return;
      }
      if (avoid.size) {
        pending = true;
        return;
      }
      setBi(n++);
      setBubble(true);
      hide = setTimeout(() => setBubble(false), 7000);
    };
    const first = setTimeout(show, 6000);
    const loop = setInterval(show, every);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      if (hide) clearTimeout(hide);
      if (later) clearTimeout(later);
      io?.disconnect();
      io2.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { from: "me", text: t }]);
    setQ("");
    setTyping(true);
    const hit = match(kb, t);
    const reply: Omit<Msg, "from"> = hit
      ? { text: hit.text, links: hit.links }
      : { text: a.fallback, links: [{ label: a.waLabel, href: a.waAsk(t) }] };
    timer.current = setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", ...reply }]);
      setTyping(false);
    }, 600);
  };

  const toggle = () => {
    quiet.current = true;
    remember();
    setBubble(false);
    setOpen((o) => !o);
    setTimeout(() => input.current?.focus(), 50);
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={a.dialog}
          className="zoom-in fixed bottom-[5.5rem] right-4 z-[56] flex max-h-[min(34rem,calc(100svh-7.5rem))] w-[min(23rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-lift ring-1 ring-brand-100 sm:right-6"
        >
          <div className="flex items-center gap-3 bg-navy-900 px-4 py-3 text-white">
            <span className="relative grid size-10 place-items-center rounded-full bg-white">
              <Image src="/images/logo-star.webp" alt="" width={208} height={232} className="h-7 w-auto" />
            </span>
            <div className="flex-1 leading-tight">
              <p className="text-[16px] font-semibold">{a.name}</p>
              <p className="text-[13px] text-white/80">{a.tagline}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={a.close} className="grid size-9 place-items-center rounded-full transition hover:bg-white/15">
              <X size={18} aria-hidden />
            </button>
          </div>

          <div ref={scroller} aria-live="polite" className="flex-1 space-y-2 overflow-y-auto bg-brand-50/60 px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={`fade-in flex flex-col gap-2 ${m.from === "me" ? "items-end" : "items-start"}`}>
                <p className={`max-w-[88%] rounded-2xl px-4 py-2 text-[14px] leading-snug ${m.from === "me" ? "rounded-br-md bg-brand-600 text-white" : "rounded-bl-md bg-white text-navy-900 ring-1 ring-brand-100"}`}>{m.from === "me" ? m.text : <Rich text={m.text} strong="font-semibold" />}</p>
                {m.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-sm inline-flex items-center rounded-full bg-navy-900 font-semibold text-white transition hover:bg-navy-700">{l.label}</a>
                ))}
              </div>
            ))}
            {typing && (
              <p className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 ring-1 ring-brand-100" aria-label={a.typing}>
                {[0, 1, 2].map((d) => <span key={d} className="twinkle size-1.5 rounded-full bg-brand-400" style={{ "--dur": "1s", "--delay": `${d * -0.25}s` } as React.CSSProperties} />)}
              </p>
            )}
          </div>

          <div className="border-t border-brand-100 bg-white px-3 pb-3 pt-3">
            <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {kb.filter((it) => it.chip).map((it) => (
                <button key={it.chip} type="button" onClick={() => ask(it.chip!)} className="btn-sm shrink-0 rounded-full bg-brand-50 font-semibold text-brand-700 ring-1 ring-brand-100 transition hover:bg-brand-100">{it.chip}</button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex items-center gap-2 rounded-full bg-brand-50 p-1.5 pl-4 ring-1 ring-brand-100 focus-within:ring-2 focus-within:ring-brand-500">
              <label htmlFor="ask-q" className="sr-only">{a.question}</label>
              <input ref={input} id="ask-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={a.placeholder} className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-navy-700" />
              <button type="submit" aria-label={a.send} className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition hover:bg-brand-700"><Send size={16} aria-hidden /></button>
            </form>
          </div>
        </div>
      )}

      {/* Asisten: tombol bulat + balon sapaan berkala di atasnya */}
      <div className="fixed bottom-4 right-4 z-[56] sm:right-6">
        {bubble && !open && (
          <div key={bi} className="bubble-in absolute bottom-[calc(100%+0.8rem)] right-0 w-max max-w-[min(16rem,calc(100vw-2rem))] origin-bottom-right">
            <div className="relative flex items-center gap-1 rounded-2xl rounded-br-md bg-white py-2.5 pl-4 pr-2 text-[15px] font-semibold leading-snug text-navy-900 shadow-[0_5px_0_0_#ffc83a,0_18px_40px_-14px_rgb(28_38_113/0.45)] ring-2 ring-toy-yellow">
              <button type="button" onClick={toggle} className="text-left">{a.bubbles[bi % a.bubbles.length]}</button>
              <button type="button" onClick={() => { quiet.current = true; remember(); setBubble(false); }} aria-label={a.bubbleClose} className="grid size-7 shrink-0 place-items-center rounded-full text-navy-700 transition hover:bg-brand-50 hover:text-navy-900">
                <X size={16} aria-hidden />
              </button>
              <span aria-hidden className="absolute -bottom-2 right-6 size-3.5 rotate-45 bg-white ring-2 ring-toy-yellow [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>
          </div>
        )}
        {/* Tombol asisten: bulat biru logo bergaya mainan 3D + denyut lingkaran halus (diam saat "kurangi gerakan") */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? a.fabClose : a.fab}
          className="group relative grid size-16 place-items-center rounded-full bg-[linear-gradient(160deg,#6aa2ff_0%,#4a84f8_45%,#2f63d6_100%)] text-white shadow-[0_6px_0_0_#2450b3,0_16px_30px_-10px_rgb(36_80_179/0.7)] ring-4 ring-white transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_0_#2450b3]"
        >
          {!open && <span aria-hidden className="fab-ping absolute inset-0 rounded-full ring-4 ring-[#4a84f8]" />}
          {open ? (
            <X size={26} aria-hidden />
          ) : (
            <>
              <MessageCircleMore size={30} aria-hidden strokeWidth={2.2} className="drop-shadow-[0_2px_0_rgb(20_50_140/0.35)]" />
              <ToyStar uid="fab-star" color="yellow" className="absolute -right-1.5 -top-1.5 w-6 rotate-12 drop-shadow-[0_2px_2px_rgb(0_0_0/0.25)]" />
            </>
          )}
        </button>
      </div>
    </>
  );
}
