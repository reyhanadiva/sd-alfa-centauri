import { Sprite } from "./space/Sprite";
import { Toy } from "./space/Toy";

/*
  Lambang di pusat CTA. Riwayat: bintang tersenyum (8 Des: "terlalu kanak-kanak"), lalu rasi berlabel ("jelek,
  tanpa tulisan saja"). Pilihan sekarang, semuanya TANPA TULISAN dan mengikuti tema mainan antariksa:
  - "roket" : roket mainan melayang di atas api yang berkedip, kepulan asap kecil keluar ke samping. Makna CTA:
              "siap meluncur". Gerak pelan, roket tidak terbang pergi.
  - "planet": planet bercincin, satelit kecil mengorbit pada lintasan elips, tetap tegak.
  - "rasi"  : rasi Alfa Centauri yang menunjuk ke Gubuk Penceng (tanpa label).
  Semua dekoratif (aria-hidden); gerak mati otomatis saat "kurangi gerakan".
*/
export type EmblemVariant = "roket" | "planet" | "rasi";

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

function Rasi() {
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
    </svg>
  );
}

const vars = (v: Record<string, string>) => v as React.CSSProperties;

function Roket() {
  return (
    <div className="relative h-56 w-48 sm:h-64 sm:w-56">
      <div className="absolute inset-x-0 top-6 mx-auto size-44 rounded-full bg-[radial-gradient(circle,rgb(255_236_170/0.5),transparent_65%)] sm:size-52" />
      {/* kepulan asap: keluar dari bawah roket ke kiri & kanan lalu memudar */}
      {[
        ["puff-l", "0s", "w-12"],
        ["puff-r", "-1.4s", "w-11"],
        ["puff-l", "-2.1s", "w-9"],
        ["puff-r", "-0.7s", "w-10"],
      ].map(([k, d, w], i) => (
        <div key={i} className={`${k} absolute bottom-3 left-1/2 ${w}`} style={{ animationDelay: d }}>
          <Toy name="cloud-tiny" sizes="48px" className="h-auto w-full" />
        </div>
      ))}
      {/* posisi tengah di pembungkus luar: animasi "bob" memakai properti translate sendiri */}
      <div className="absolute left-1/2 top-0 w-[48%] -translate-x-1/2">
        <div className="bob relative" style={vars({ "--dur": "4.5s", "--b": "-10px", "--r": "2deg" })}>
          <Sprite src="/sprites/rocket-flame.webp" frames={6} w={171} h={220} fps={14} className="absolute left-1/2 top-[93%] w-[46%] -translate-x-1/2" />
          <Toy name="rocket-hero" sizes="(min-width: 640px) 108px, 92px" className="relative h-auto w-full drop-shadow-[0_12px_16px_rgb(20_50_140/0.35)]" />
        </div>
      </div>
    </div>
  );
}

function Planet() {
  const dur = vars({ "--dur": "16s" });
  return (
    <div className="relative h-40 w-64 sm:h-48 sm:w-72">
      <div className="absolute left-1/2 top-1/2 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_236_170/0.45),transparent_65%)]" />
      <div className="absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2 sm:w-44">
        <div className="bob" style={vars({ "--dur": "8s", "--b": "-6px" })}>
          <Toy name="planet-orange" sizes="176px" className="h-auto w-full drop-shadow-[0_12px_18px_rgb(20_50_140/0.35)]" />
        </div>
      </div>
      {/* satelit mengorbit pada elips (skala-Y 0.4), tetap tegak: rotasi dibalik dan skala dikembalikan */}
      <div className="absolute inset-0 scale-y-[0.4]">
        <div className="spin absolute inset-0" style={dur}>
          <div className="spin-rev absolute left-full top-1/2 w-11 -translate-x-1/2 -translate-y-1/2 sm:w-12" style={dur}>
            <div className="scale-y-[2.5]">
              <Toy name="satellite" sizes="48px" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CtaEmblem({ variant }: { variant: EmblemVariant }) {
  return (
    <div aria-hidden className="relative">
      {variant === "roket" ? (
        <Roket />
      ) : variant === "planet" ? (
        <Planet />
      ) : (
        <div className="bob" style={vars({ "--dur": "9s", "--b": "-5px" })}>
          <Rasi />
        </div>
      )}
    </div>
  );
}
