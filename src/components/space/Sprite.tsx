"use client";

import { useEffect, useRef, useState } from "react";

/*
  Pemutar sprite sheet untuk animasi frame-per-frame hasil ChatGPT (alien berkedip, astronot melambai, api roket).

  Siapkan gambarnya dulu dengan `python3 scripts/sprite_sheet.py` (memotong grid, meratakan posisi tiap frame,
  lalu menyusunnya jadi SATU BARIS frame berukuran sama dalam WebP). Komponen ini menggeser gambar per frame
  dengan CSS: ringan, tanpa JavaScript.

  - `fps`: semua frame sama lama (cocok untuk api yang berkedip).
  - `seq`: urutan [frame, detik] untuk gerak yang lebih hidup, mis. diam lama lalu berkedip cepat,
    atau melambai dua kali lalu istirahat. Gambar tidak perlu menggandakan frame.
  - Dekoratif: aria-hidden. "Kurangi gerakan": berhenti di frame `still`.
  - Ikut berhenti bila induknya diberi data-paused / data-hold (aturan global di globals.css).
  - Gambar baru diunduh saat sprite mendekati layar (hemat kuota & mempercepat tampil pertama di HP).
    Sprite di layar pertama (hero) diberi `eager` supaya langsung tampil.
*/
type Props = {
  src: string; // WebP satu baris frame, mis. /sprites/rocket-flame.webp
  frames: number; // jumlah frame dalam baris
  w: number; // lebar satu frame (px asli), untuk rasio
  h: number; // tinggi satu frame (px asli)
  fps?: number;
  seq?: [number, number][];
  still?: number; // frame yang ditampilkan saat animasi dimatikan
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean; // langsung unduh (untuk sprite di layar pertama)
};

const pos = (k: number, n: number) => `${n > 1 ? (k / (n - 1)) * 100 : 0}% 0`;

export function Sprite({ src, frames, w, h, fps = 10, seq, still = 0, className = "", style, eager = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(eager);
  useEffect(() => {
    const el = ref.current;
    if (show || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);
  let css = "";
  let anim: string | undefined;
  if (seq?.length) {
    const total = seq.reduce((t, [, d]) => t + d, 0);
    const name = `spr-${src.replace(/[^a-z0-9]/gi, "")}`;
    let t = 0;
    const steps = seq.map(([f, d]) => {
      const at = (t / total) * 100;
      t += d;
      return `${at.toFixed(3)}%{background-position:${pos(f, frames)}}`;
    });
    css = `@keyframes ${name}{${steps.join("")}100%{background-position:${pos(seq[0][0], frames)}}}`;
    anim = `${name} ${total}s step-end infinite`;
  }
  return (
    <>
      {css && <style>{css}</style>}
      <div
        ref={ref}
        aria-hidden
        className={`sprite bg-no-repeat transition-opacity duration-500 ${show ? "" : "opacity-0"} ${className}`}
        style={{
          aspectRatio: `${w} / ${h}`,
          backgroundImage: show ? `url(${src})` : undefined,
          backgroundSize: `${frames * 100}% 100%`,
          "--frames": frames,
          "--dur": `${frames / fps}s`,
          "--still": pos(still, frames).split(" ")[0],
          ...(anim ? { animation: anim } : null),
          ...style,
        } as React.CSSProperties}
      />
    </>
  );
}

/* Urutan gerak yang dipakai di beberapa tempat */
// Alien: diam, berkedip cepat, diam, melambai dua kali, diam.
export const ALIEN_SEQ: [number, number][] = [
  [0, 2.2], [2, 0.08], [3, 0.12], [4, 0.08], [0, 1.6], [5, 0.14], [6, 0.32], [5, 0.14], [6, 0.32], [7, 0.2], [0, 1.2],
];
// Astronot: istirahat, melambai dua kali, istirahat.
export const WAVE_SEQ: [number, number][] = [
  [0, 1.1], [1, 0.12], [2, 0.12], [3, 0.2], [4, 0.12], [5, 0.12], [3, 0.2], [4, 0.12], [5, 0.12], [2, 0.12], [1, 0.12], [0, 1.4],
];
// Bintang: diam, mengempis-melompat dengan kilau, diam, mengedip.
export const STAR_SEQ: [number, number][] = [
  [0, 1.8], [1, 0.12], [2, 0.16], [3, 0.24], [4, 0.14], [0, 1.4], [5, 0.55], [0, 0.6],
];
