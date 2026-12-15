"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon, LayoutGrid } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";

// Ekstrakurikuler (konsep versi lama yang disukai): panel biru dengan dua tampilan, kisi ikon mainan 3D atau satu foto besar
// per kegiatan yang bisa digeser. Klik kegiatan di kisi = langsung ke fotonya. Kisi 3 kolom selalu penuh:
// 11 kegiatan + sel "Lihat semua foto" = 3 x 4 (bila jumlahnya berubah, tombol otomatis pindah ke bawah kisi). Foto: `photo` per kegiatan di content/*.ts.
export function EkskulPanel({ lang }: { lang: Lang }) {
  const { ekskul: ui } = getT(lang).program;
  const ekskul = ui.items;
  // Sel "Lihat semua foto" ikut kisi hanya bila melengkapi baris terakhir (mis. 11 + 1 = 3 x 4).
  // Bila tidak (mis. 12 kegiatan), tombolnya pindah ke bawah kisi supaya tidak ada sel menggantung.
  const seeAllCell = (ekskul.length + 1) % 3 === 0;
  const [mode, setMode] = useState<"grid" | "foto">("grid");
  const [idx, setIdx] = useState(0);
  const rail = useRef<HTMLUListElement>(null);
  const jump = useRef<number | null>(null);

  const open = (i: number) => {
    jump.current = i;
    setIdx(i);
    setMode("foto");
  };
  useEffect(() => {
    const el = rail.current;
    if (mode === "foto" && el && jump.current !== null) {
      el.scrollTo({ left: jump.current * el.clientWidth, behavior: "instant" });
      jump.current = null;
    }
  }, [mode]);

  const go = (i: number) => {
    const el = rail.current;
    if (!el) return;
    const n = (i + ekskul.length) % ekskul.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = rail.current;
    if (el) setIdx(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div id="ekskul" className="reveal relative isolate flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem] bg-[linear-gradient(165deg,#4a84f8_0%,#3a6fe0_45%,#2f5fcf_100%)] p-5 text-white shadow-[0_8px_0_0_#2450b3,0_30px_50px_-30px_rgb(36_80_179/0.8)] sm:p-6">
      <div aria-hidden className="dot-field absolute inset-0 -z-10 opacity-25" />
      <div aria-hidden className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-[radial-gradient(circle,rgb(255_226_140/0.45),transparent_65%)]" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[1.6rem] font-black !text-white">{ui.title}</h3>
          {/* Jumlah ekskul disorot sebagai keping kuning di kalimat, bukan angka yang menempel di judul */}
          <p className="mt-1 text-[15px] text-white/90">
            <span className="mr-1.5 inline-flex items-center rounded-full bg-toy-yellow px-2.5 py-0.5 font-display text-[14px] font-black text-navy-900 shadow-[0_3px_0_0_#d99a00]">
              {ui.countChip.replace("{n}", String(ekskul.length))}
            </span>
            {ui.sub}
          </p>
        </div>
        <div role="group" aria-label={ui.view} className="relative flex shrink-0 rounded-full bg-white/10 p-1">
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 w-9 rounded-full bg-white shadow transition-transform duration-500 ease-brand"
            style={{ transform: `translateX(${mode === "grid" ? 0 : 100}%)` }}
          />
          {(
            [
              ["grid", ui.grid, LayoutGrid],
              ["foto", ui.photo, ImageIcon],
            ] as const
          ).map(([m, label, I]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              aria-label={ui.viewLabel.replace("{x}", label)}
              className={`relative z-10 grid size-9 place-items-center rounded-full transition-colors duration-300 ${mode === m ? "text-navy-900" : "text-white/80 hover:text-white"}`}
            >
              <I size={16} aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {mode === "grid" ? (
        <>
          <ul key="grid" className="fade-in mt-5 grid flex-1 auto-rows-fr grid-cols-3 gap-2">
            {ekskul.map((e, i) => (
              <li key={e.label} className="flex">
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={ui.see.replace("{x}", e.label)}
                  className="group flex w-full flex-col items-center justify-center gap-2 rounded-2xl bg-white/[0.12] p-2 py-3.5 text-center shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.12)] ring-1 ring-white/25 transition hover:bg-white/20 active:scale-95"
                >
                  <span className="relative grid size-14 place-items-center">
                    <span aria-hidden className="absolute inset-1.5 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.38),transparent_70%)]" />
                    <Image
                      src={e.art}
                      alt=""
                      width={192}
                      height={192}
                      sizes="56px"
                      draggable={false}
                      className="relative size-14 select-none drop-shadow-[0_5px_6px_rgb(8_40_92/0.38)] transition-transform duration-300 ease-brand group-hover:-translate-y-1 group-hover:-rotate-6"
                    />
                  </span>
                  <span className="text-[13.5px] font-semibold leading-tight">{e.label}</span>
                </button>
              </li>
            ))}
            {seeAllCell && (
              <li className="flex">
                <button
                  type="button"
                  onClick={() => open(0)}
                  className="group flex w-full flex-col items-center justify-center gap-2 rounded-2xl bg-gold-400 p-2 py-3.5 text-center text-navy-900 shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.1)] transition hover:bg-gold-300 active:scale-95"
                >
                  <Image
                    src="/ekskul/galeri.webp"
                    alt=""
                    width={192}
                    height={192}
                    sizes="56px"
                    draggable={false}
                    className="size-14 select-none drop-shadow-[0_5px_6px_rgb(120_70_0/0.3)] transition-transform duration-300 ease-brand group-hover:-translate-y-1 group-hover:rotate-6"
                  />
                  <span className="text-[13.5px] font-bold leading-tight">{ui.seeAll}</span>
                </button>
              </li>
            )}
          </ul>
          {!seeAllCell && (
          <button
            type="button"
            onClick={() => open(0)}
            className="fade-in mt-2 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gold-400 px-4 py-2.5 text-[14px] font-bold text-navy-900 shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.1)] transition hover:bg-gold-300 active:scale-[0.98]"
          >
            <Image src="/ekskul/galeri.webp" alt="" width={192} height={192} sizes="32px" draggable={false} className="size-8 select-none drop-shadow-[0_3px_4px_rgb(120_70_0/0.3)]" />
            {ui.seeAll}
          </button>
          )}
        </>
      ) : (
        <div key="foto" className="fade-in relative mt-5 h-[20rem] min-h-[20rem] flex-1">
          <ul
            ref={rail}
            onScroll={onScroll}
            aria-label={ui.title}
            tabIndex={0}
            className="flex size-full snap-x snap-mandatory overflow-x-auto rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-gold-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {ekskul.map((e) => (
              <li key={e.label} className="relative isolate size-full shrink-0 snap-center">
                <Photo src={e.photo} alt="" decorative label={e.label} sizes="(min-width:1280px) 780px, (min-width:1024px) 1170px, (min-width:640px) 90vw, 480px" className="-z-20" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f3f78]/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-navy-900/65 py-1 pl-1.5 pr-4 text-lg font-semibold backdrop-blur">
                  <Image src={e.art} alt="" width={192} height={192} sizes="32px" className="size-8" />
                  {e.label}
                </p>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => go(idx - 1)} aria-label={ui.prev} className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lift transition hover:bg-white">
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button type="button" onClick={() => go(idx + 1)} aria-label={ui.next} className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lift transition hover:bg-white">
            <ChevronRight size={20} aria-hidden />
          </button>
          <p className="absolute bottom-4 right-4 rounded-full bg-navy-900/70 px-3 py-1 text-[13px] font-semibold tabular-nums backdrop-blur">
            {idx + 1} / {ekskul.length}
          </p>
        </div>
      )}
    </div>
  );
}
