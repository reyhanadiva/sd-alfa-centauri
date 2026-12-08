"use client";

import { useEffect, useRef } from "react";
import { Sprite } from "./space/Sprite";
import { Toy } from "./space/Toy";

const vars = (v: Record<string, string>) => v as React.CSSProperties;

/*
  Kaki footer "Senja di padang" (8 Des 2026, inspirasi: footer berlatar pemandangan nyata, Acme, Ironclad).
  Tujuan: terasa NYATA dan HANGAT, bukan kartun tempelan.
  - Padang rumput berbukit pada jam emas: 5 lapis dengan perspektif udara (makin jauh makin pudar & kebiruan),
    tepi bukit disinari cahaya keemasan dari matahari rendah.
  - Matahari & cahayanya mengikuti kursor secara halus (acuan footer English Now); di HP diam di tempat.
  - Gerak tipis: awan tipis bergeser pelan, burung (sprite mengepak, sama dengan hero) terbang jauh; di HP matahari
    bergeser pelan sendiri karena tidak ada kursor.
  - Footer dibuat lebih pendek: adegan naik ke belakang bagian bawah kolom tautan (teks membaur dengan latar).
  - Satu benda "ajaib" kecil di tengah padang (seperti meja di padang pada inspirasi Acme): roket mainan berdiri di
    rumput, sesuai tema mainan antariksa. Properti padang mainan (t16: pohon, semak, bunga, rumput) kecil-kecil;
    pohon di bukit jauh dipudarkan supaya perspektif udaranya tetap terasa.
  - Tekstur butiran halus di seluruh footer (globals: .grain) supaya gradasi terasa seperti foto/cetakan.
  Dekoratif (aria-hidden). Gerak dijeda saat tidak terlihat (OffscreenPause) dan diam saat "kurangi gerakan".
*/

// Properti padang (aset mainan t16), titik kaki pada kurva bukit (viewBox 1440x360). "haze": jauh, dipudarkan.
// Urutan = urutan gambar (yang lebih dekat digambar belakangan).
const PROPS: { name: string; x: number; y: number; w: string; haze?: boolean; sizes: string }[] = [
  { name: "tree-small", x: 248, y: 162, w: "w-3 sm:w-4 lg:w-5", haze: true, sizes: "20px" },
  { name: "tree-big", x: 1174, y: 163, w: "w-4 sm:w-5 lg:w-6", haze: true, sizes: "24px" },
  { name: "tree-small", x: 1334, y: 158, w: "w-3 sm:w-3.5 lg:w-4", haze: true, sizes: "16px" },
  { name: "tree-small", x: 150, y: 216, w: "w-6 sm:w-8 lg:w-10", sizes: "40px" },
  { name: "tree-big", x: 1251, y: 214, w: "w-8 sm:w-11 lg:w-14", sizes: "56px" },
  { name: "bush", x: 1007, y: 266, w: "w-9 sm:w-12 lg:w-14", sizes: "56px" },
  { name: "flowers-white", x: 620, y: 251, w: "w-7 sm:w-9 lg:w-11", sizes: "44px" },
  { name: "flowers-pink", x: 690, y: 254, w: "w-5 sm:w-7 lg:w-8", sizes: "32px" },
  { name: "grass-tuft", x: 210, y: 296, w: "w-7 sm:w-9 lg:w-10", sizes: "40px" },
  { name: "grass-tuft", x: 1320, y: 294, w: "w-6 sm:w-8 lg:w-9", sizes: "36px" },
];

export function FooterScene() {
  const ref = useRef<HTMLDivElement>(null);

  // matahari mengikuti kursor (hanya perangkat dengan mouse; diperlambat lewat transisi CSS)
  useEffect(() => {
    const el = ref.current?.closest("footer");
    const scene = ref.current;
    if (!el || !scene || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = Math.min(0.85, Math.max(0.15, (e.clientX - r.left) / r.width));
        scene.style.setProperty("--sx", `${(x * 100).toFixed(1)}%`);
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="sun-scene pointer-events-none relative -mt-10 h-[200px] sm:-mt-24 sm:h-[250px] lg:-mt-[9.5rem] lg:h-[290px]" style={{ "--sx": "62%" } as React.CSSProperties}>
      {/* matahari rendah + cahaya keemasan (mengikuti kursor) */}
      <div className="absolute top-[30%] size-0" style={{ left: "var(--sx)" }}>
        <div className="absolute size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_226_160/0.85)_0%,rgb(255_200_140/0.35)_26%,transparent_60%)]" />
        <div className="absolute size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fffbe8_0%,#ffe6a8_45%,rgb(255_220_150/0)_72%)] sm:size-32" />
      </div>

      {/* awan tipis bergeser pelan */}
      <div className="wisp absolute left-[8%] top-[10%] h-6 w-72 rounded-full bg-white/55 blur-xl sm:w-[28rem]" style={{ "--dur": "70s" } as React.CSSProperties} />
      <div className="wisp absolute left-[48%] top-[20%] h-4 w-56 rounded-full bg-white/45 blur-lg sm:w-96" style={{ "--dur": "90s", animationDelay: "-30s" } as React.CSSProperties} />

      {/* burung (sprite mengepak, sama dengan hero): sepasang terbang ke kanan, satu ke kiri, jauh & kecil */}
      <div className="glide absolute left-0 top-[8%]" style={vars({ "--dur": "44s", animationDelay: "-10s" })}>
        <div className="relative h-6 w-12 sm:h-8 sm:w-20">
          <Sprite src="/sprites/bird-flap.webp" frames={6} w={149} h={120} fps={11} className="absolute bottom-0 right-0 w-5 sm:w-8" />
          <Sprite src="/sprites/bird-flap-yellow.webp" frames={6} w={151} h={120} fps={9} className="absolute left-0 top-0 w-4 sm:w-6" style={{ animationDelay: "-0.25s" }} />
        </div>
      </div>
      <div className="glide-rev absolute left-0 top-[20%]" style={vars({ "--dur": "58s", animationDelay: "-36s" })}>
        <div className="-scale-x-100">
          <Sprite src="/sprites/bird-flap-yellow.webp" frames={6} w={151} h={120} fps={10} className="w-4 opacity-90 sm:w-6" />
        </div>
      </div>

      {/* padang berbukit, 5 lapis */}
      <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fl1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c9d9db" /><stop offset="1" stopColor="#d6dfcf" /></linearGradient>
          <linearGradient id="fl2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b2cfa9" /><stop offset="1" stopColor="#bcd29a" /></linearGradient>
          <linearGradient id="fl3" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#98c47b" /><stop offset="1" stopColor="#97bd66" /></linearGradient>
          <linearGradient id="fl4" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fb058" /><stop offset="1" stopColor="#6d9f45" /></linearGradient>
          <linearGradient id="fl5" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5f9640" /><stop offset="0.5" stopColor="#4b8136" /><stop offset="1" stopColor="#3a6b2c" /></linearGradient>
          <filter id="fl-soft" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter>
          <filter id="fl-rim" x="-5%" y="-50%" width="110%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter>
          {/* tekstur rumput: noise memanjang vertikal, dipotong sesuai bentuk bukit */}
          <filter id="fl-grass" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85 0.07" numOctaves="2" seed="7" result="t" />
            <feColorMatrix in="t" values="0 0 0 0 0.12  0 0 0 0 0.24  0 0 0 0 0.06  0 0 0 1.1 -0.35" result="g" />
            <feComposite in="g" in2="SourceGraphic" operator="in" />
          </filter>
          {/* cahaya tepi bukit paling terang di dekat matahari, memudar ke kiri & kanan */}
          <linearGradient id="fl-rimg" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff0c4" stopOpacity="0" />
            <stop offset="0.45" stopColor="#fff0c4" stopOpacity="0.55" />
            <stop offset="0.62" stopColor="#fff4d0" stopOpacity="0.95" />
            <stop offset="0.82" stopColor="#fff0c4" stopOpacity="0.4" />
            <stop offset="1" stopColor="#fff0c4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g filter="url(#fl-soft)">
          <path d="M0 150 C 170 112 330 104 520 128 C 720 154 880 96 1080 92 C 1250 88 1370 112 1440 122 V360 H0 Z" fill="url(#fl1)" opacity="0.95" />
        </g>
        <path d="M0 190 C 220 150 450 142 690 172 C 920 202 1140 140 1440 158 V360 H0 Z" fill="url(#fl2)" />
        <path d="M0 190 C 220 150 450 142 690 172 C 920 202 1140 140 1440 158" fill="none" stroke="url(#fl-rimg)" strokeWidth="2.2" opacity="0.8" filter="url(#fl-rim)" />
        <path d="M0 228 C 280 192 540 188 800 214 C 1040 238 1250 200 1440 206 V360 H0 Z" fill="url(#fl3)" />
        <path d="M0 228 C 280 192 540 188 800 214 C 1040 238 1250 200 1440 206 V360 H0 Z" fill="#000" filter="url(#fl-grass)" opacity="0.28" />
        <path d="M0 228 C 280 192 540 188 800 214 C 1040 238 1250 200 1440 206" fill="none" stroke="url(#fl-rimg)" strokeWidth="2.4" opacity="0.7" filter="url(#fl-rim)" />
        <path d="M0 266 C 250 240 500 236 760 256 C 1020 276 1250 246 1440 250 V360 H0 Z" fill="url(#fl4)" />
        <path d="M0 266 C 250 240 500 236 760 256 C 1020 276 1250 246 1440 250 V360 H0 Z" fill="#000" filter="url(#fl-grass)" opacity="0.38" />
        <path d="M0 266 C 250 240 500 236 760 256 C 1020 276 1250 246 1440 250" fill="none" stroke="url(#fl-rimg)" strokeWidth="2.6" opacity="0.6" filter="url(#fl-rim)" />
        <path d="M0 300 C 300 282 620 280 900 292 C 1150 302 1320 288 1440 290 V360 H0 Z" fill="url(#fl5)" />
        <path d="M0 300 C 300 282 620 280 900 292 C 1150 302 1320 288 1440 290 V360 H0 Z" fill="#000" filter="url(#fl-grass)" opacity="0.5" />
        <path d="M0 300 C 300 282 620 280 900 292 C 1150 302 1320 288 1440 290" fill="none" stroke="url(#fl-rimg)" strokeWidth="2.4" opacity="0.45" filter="url(#fl-rim)" />
      </svg>

      {/* properti padang mainan: pohon (yang jauh dipudarkan seperti berkabut), semak, bunga, rumput */}
      {PROPS.map((p, i) => (
        <div
          key={i}
          className={`absolute -translate-x-1/2 ${p.w} ${p.haze ? "opacity-70 blur-[0.4px] brightness-110 saturate-[0.55]" : ""}`}
          style={{ left: `${((p.x / 1440) * 100).toFixed(2)}%`, bottom: `${(((360 - p.y) / 360) * 100).toFixed(2)}%` }}
        >
          <Toy name={p.name as "bush"} sizes={p.sizes} className="h-auto w-full" />
        </div>
      ))}

      {/* cahaya hangat menyapu padang dari arah matahari */}
      <div className="absolute inset-0 mix-blend-soft-light" style={{ background: "radial-gradient(60% 90% at var(--sx) 30%, rgb(255 214 140 / 0.9), transparent 70%)" }} />

      {/* roket mainan berdiri di rumput: satu benda "ajaib" di padang yang nyata */}
      <div className="absolute left-[28%] w-7 -translate-x-1/2 sm:w-9 lg:w-10" style={{ bottom: `${(((360 - 224) / 360) * 100).toFixed(1)}%` }}>
        <span className="absolute -bottom-[6%] left-1/2 h-[10%] w-[150%] -translate-x-1/2 rounded-[50%] bg-[#2f5a24]/35 blur-[2px]" />
        <Toy name="rocket-hero" sizes="40px" className="relative h-auto w-full drop-shadow-[0_0_10px_rgb(255_226_150/0.55)]" />
      </div>
    </div>
  );
}
