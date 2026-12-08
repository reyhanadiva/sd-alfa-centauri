import Image from "next/image";
import { Toy } from "./space/Toy";

/*
  Lambang di pusat CTA (8 Des 2026: "bintang tersenyum terasa terlalu kanak-kanak untuk SD"). Tiga pilihan:
  - "rasi"  : rasi bintang asli. Alfa Centauri (bintang ganda, dua inti saling mengorbit pelan) dan Beta Centauri
              menjadi "penunjuk" ke Gubuk Penceng (Rasi Pari / Salib Selatan), rasi penunjuk arah selatan yang
              dipakai petani & pelaut Nusantara. Makna: sekolah sebagai penunjuk arah. Posisi bintang dihitung dari
              koordinat langit (RA/Dek) yang disederhanakan.
  - "logo"  : bintang logo sekolah (putih) bercahaya, satu bintang kecil kuning mengorbit pelan.
  - "mainan": bintang mainan kuning TANPA wajah + bintang merah mengorbit (gaya mainan 3D, lebih kalem).
  Semua dekoratif (aria-hidden); gerak mati otomatis saat "kurangi gerakan".
*/
export type EmblemVariant = "rasi" | "logo" | "mainan";

// x, y (px pada viewBox 300x124), jari-jari inti, warna, jeda kedip
const RASI = {
  alpha: { x: 34, y: 74 },
  beta: { x: 97, y: 68 },
  cross: [
    { k: "mimosa", x: 228, y: 58, r: 4.2, c: "#e8f1ff", d: "-0.6s" },
    { k: "gacrux", x: 256, y: 20, r: 3.9, c: "#ffd6ad", d: "-1.8s" },
    { k: "acrux", x: 263, y: 104, r: 5, c: "#ffffff", d: "-2.6s" },
    { k: "epsilon", x: 274, y: 68, r: 2, c: "#dfe9ff", d: "-1.1s" },
    { k: "delta", x: 284, y: 44, r: 2.7, c: "#eef4ff", d: "-3.2s" },
  ],
};

function Rasi({ labelA, labelB }: { labelA: string; labelB: string }) {
  const { alpha: a, beta: b, cross } = RASI;
  const [mim, gac, acr, , del] = cross;
  return (
    <svg viewBox="0 0 300 124" className="h-auto w-[18rem] overflow-visible sm:w-[23rem] lg:w-[26rem]" aria-hidden>
      <defs>
        <radialGradient id="rasi-glow">
          <stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffe08a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rasi-glow-w">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* garis rasi */}
      <g stroke="#fff" strokeLinecap="round" fill="none">
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1={b.x + 10} y1={b.y - 0.8} x2={mim.x - 14} y2={mim.y + 1.3} strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="2 6" className="dash-run" style={{ animationDuration: "2.4s" }} />
        <line x1={gac.x} y1={gac.y} x2={acr.x} y2={acr.y} strokeOpacity="0.55" strokeWidth="1.4" />
        <line x1={mim.x} y1={mim.y} x2={del.x} y2={del.y} strokeOpacity="0.55" strokeWidth="1.4" />
      </g>
      {/* Gubuk Penceng */}
      {cross.map((s) => (
        <g key={s.k}>
          <circle cx={s.x} cy={s.y} r={s.r * 3.2} fill="url(#rasi-glow-w)" opacity="0.55" />
          <circle cx={s.x} cy={s.y} r={s.r} fill={s.c} className="twinkle" style={{ "--dur": "4.2s", "--delay": s.d } as React.CSSProperties} />
        </g>
      ))}
      {/* Beta Centauri */}
      <circle cx={b.x} cy={b.y} r="17" fill="url(#rasi-glow-w)" opacity="0.6" />
      <circle cx={b.x} cy={b.y} r="5.6" fill="#f4f8ff" className="twinkle" style={{ "--dur": "5s", "--delay": "-2s" } as React.CSSProperties} />
      {/* Alfa Centauri: bintang ganda, dua inti saling mengorbit */}
      <circle cx={a.x} cy={a.y} r="30" fill="url(#rasi-glow)" className="glow-pulse" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      <g style={{ transformOrigin: `${a.x}px ${a.y}px` }} className="orbit" >
        <circle cx={a.x - 3.4} cy={a.y} r="5.4" fill="#fff8dc" />
        <circle cx={a.x + 4.6} cy={a.y} r="3.6" fill="#ffd27a" />
      </g>
      <text x={a.x} y={a.y + 30} textAnchor="middle" className="fill-white/85 font-display text-[11px] font-bold tracking-wide">
        {labelA}
      </text>
      <text x={gac.x + 6} y={acr.y + 22} textAnchor="middle" className="fill-white/65 font-display text-[10px] font-semibold tracking-wide">
        {labelB}
      </text>
    </svg>
  );
}

export function CtaEmblem({ variant, labelA, labelB }: { variant: EmblemVariant; labelA: string; labelB: string }) {
  if (variant === "rasi") {
    return (
      <div aria-hidden className="bob relative" style={{ "--dur": "9s", "--b": "-5px" } as React.CSSProperties}>
        <Rasi labelA={labelA} labelB={labelB} />
      </div>
    );
  }
  const dur = { "--dur": "22s" } as React.CSSProperties;
  return (
    <div aria-hidden className="bob relative size-36 sm:size-44" style={{ "--dur": "7s", "--b": "-6px" } as React.CSSProperties}>
      <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgb(255_236_170/0.5),transparent_62%)]" />
      <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-white/30" />
      {variant === "logo" ? (
        <>
          <div className="absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2">
            <Image src="/images/logo-star.png" alt="" width={208} height={232} sizes="96px" className="h-auto w-full brightness-0 invert drop-shadow-[0_0_18px_rgb(255_255_255/0.75)]" />
          </div>
          <div className="spin absolute inset-0" style={dur}>
            <div className="spin-rev absolute left-[88%] top-1/2 w-[16%] -translate-x-1/2 -translate-y-1/2" style={dur}>
              <Toy name="star" sizes="32px" className="h-auto w-full drop-shadow-[0_0_8px_rgb(255_224_138/0.9)]" />
            </div>
          </div>
        </>
      ) : (
        <div className="spin absolute inset-0" style={dur}>
          <div className="spin-rev absolute left-[41%] top-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2" style={dur}>
            <Toy name="star" sizes="(min-width: 640px) 100px, 82px" className="h-auto w-full drop-shadow-[0_10px_14px_rgb(20_50_140/0.35)]" />
          </div>
          <div className="spin-rev absolute left-[88%] top-1/2 w-[24%] -translate-x-1/2 -translate-y-1/2" style={dur}>
            <Toy name="star-red" sizes="48px" className="h-auto w-full drop-shadow-[0_6px_10px_rgb(20_50_140/0.35)]" />
          </div>
        </div>
      )}
    </div>
  );
}
