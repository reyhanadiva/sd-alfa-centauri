import { Toy } from "./space/Toy";

/*
  Adegan kaki footer: "pangkalan antariksa mainan" di permukaan planet jingga (8 Des 2026; ide adegan berlapis yang
  hidup dipertahankan, tema disesuaikan: bukit & bus -> permukaan planet & penjelajah). Semua digambar kode (SVG)
  supaya menyatu, tanpa tulisan:
  - lapisan permukaan planet berkawah (jauh, tengah, depan) dengan kilap plastik di tepi atas;
  - awan mainan menyeberang di antara lapisan jauh dan tengah (langit "wallpaper" mainan), planet biru kecil;
  - pangkalan: kubah kaca besar & kecil, menara antena dengan lampu berkedip, piringan satelit (aset mainan t13);
  - penjelajah (rover) mainan melintas pelan; rodanya gambar terpisah yang berputar.
  Permukaan planet tetap digambar kode (bukan gambar AI) supaya bisa berlapis & menyesuaikan semua lebar layar.
  Gerak dijeda saat footer tidak terlihat (OffscreenPause) dan diam saat "kurangi gerakan".

  Lapisan memakai viewBox 1440x230 dengan preserveAspectRatio="none": tinggi permukaan pada x% tertentu selalu sama,
  jadi benda diletakkan dengan left:% dan bottom:% (dihitung dari kurva) di semua lebar layar.
*/

const H = 230;
const b = (y: number) => `${(((H - y) / H) * 100).toFixed(2)}%`; // y viewBox -> bottom:%
const vars = (v: Record<string, string>) => v as React.CSSProperties;

function Crater({ x, y, rx, ry, dark, rim }: { x: number; y: number; rx: number; ry: number; dark: string; rim: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={dark} />
      <path d={`M${x - rx} ${y} A ${rx} ${ry} 0 0 0 ${x + rx} ${y}`} fill="none" stroke={rim} strokeWidth="2.2" opacity="0.8" />
    </g>
  );
}

function Rock({ className = "", c = "#e2722f" }: { className?: string; c?: string }) {
  return (
    <svg viewBox="0 0 40 22" className={className} aria-hidden>
      <path d="M3 20 Q2 9 12 6 Q20 1 28 6 Q38 9 37 20 Z" fill={c} />
      <path d="M11 9 Q18 4 25 7" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

// pusat roda pada gambar badan rover (px dari 420): menutupi kaki pendaratnya
const WHEELS = [57, 198, 344];

const CLOUDS = [
  { name: "cloud-wide", w: "w-16 sm:w-24 lg:w-28", bottom: "64%", dur: "64s", delay: "-12s", rest: "12vw", o: "opacity-95" },
  { name: "cloud-small", w: "w-12 sm:w-16 lg:w-20", bottom: "74%", dur: "82s", delay: "-50s", rest: "58vw", o: "opacity-90" },
  { name: "cloud-mid", w: "w-16 sm:w-20 lg:w-24", bottom: "42%", dur: "72s", delay: "-30s", rest: "40vw", o: "opacity-85" },
] as const;

export function FooterScene() {
  return (
    <div aria-hidden className="pointer-events-none relative h-[150px] overflow-hidden sm:h-[190px] lg:h-[220px]">
      {/* langit: planet biru kecil & kilau */}
      <div className="bob absolute left-[7%] top-[6%] w-8 sm:w-10" style={vars({ "--dur": "9s", "--b": "-6px", "--r": "6deg" })}>
        <Toy name="planet-blue" sizes="40px" className="h-auto w-full" />
      </div>
      {[
        ["24%", "18%", "-1s"],
        ["46%", "8%", "-2.4s"],
        ["88%", "12%", "-0.6s"],
      ].map(([l, t, d]) => (
        <svg key={l} viewBox="0 0 20 20" className="twinkle absolute w-3 sm:w-4" style={{ left: l, top: t, ...vars({ "--dur": "3.6s", "--delay": d }) }}>
          <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0 Z" fill="#ffc83a" />
        </svg>
      ))}

      {/* permukaan jauh */}
      <svg viewBox="0 0 1440 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fs-back" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffe6cf" />
            <stop offset="1" stopColor="#ffd3ab" />
          </linearGradient>
        </defs>
        <path d="M0 118 C 200 88 380 94 560 110 C 760 128 940 90 1140 96 C 1290 100 1390 110 1440 114 V230 H0 Z" fill="url(#fs-back)" />
        <ellipse cx="300" cy="112" rx="34" ry="6" fill="#ffeedd" opacity="0.9" />
        <ellipse cx="1010" cy="104" rx="26" ry="5" fill="#ffeedd" opacity="0.9" />
      </svg>

      {/* awan menyeberang di antara permukaan jauh dan tengah */}
      {CLOUDS.map((c) => (
        <div key={c.name} className="cloud-cross absolute left-0" style={{ bottom: c.bottom, ...vars({ "--dur": c.dur, "--delay": c.delay, "--rest": c.rest }) }}>
          <div className="cloud-bob" style={vars({ "--bob": "10s" })}>
            <Toy name={c.name} sizes="160px" className={`h-auto ${c.w} ${c.o}`} />
          </div>
        </div>
      ))}

      {/* permukaan tengah + pangkalan */}
      <svg viewBox="0 0 1440 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fs-mid" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffc290" />
            <stop offset="1" stopColor="#ffa96a" />
          </linearGradient>
        </defs>
        <path d="M0 150 C 240 126 480 130 720 146 C 960 162 1200 128 1440 136 V230 H0 Z" fill="url(#fs-mid)" />
        <path d="M0 150 C 240 126 480 130 720 146 C 960 162 1200 128 1440 136" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.35" />
        <Crater x={210} y={152} rx={30} ry={6} dark="#f39a5a" rim="#ffd8b5" />
        <Crater x={560} y={158} rx={22} ry={5} dark="#f39a5a" rim="#ffd8b5" />
        <Crater x={1340} y={150} rx={24} ry={5} dark="#f39a5a" rim="#ffd8b5" />
      </svg>
      {/* pangkalan: menara (lampu berkedip), kubah besar & kecil, piringan satelit (aset mainan t13) */}
      <div className="absolute left-[69%] w-5 -translate-x-1/2 sm:w-7 lg:w-8" style={{ bottom: b(149) }}>
        <Toy name="tower" sizes="32px" className="h-auto w-full" />
        <span className="beacon-glow absolute left-1/2 top-[6%] aspect-square w-[230%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_70_60/0.85),rgb(255_70_60/0.25)_35%,transparent_65%)]" />
      </div>
      <div className="absolute left-[78%] w-24 -translate-x-1/2 sm:w-32 lg:w-40" style={{ bottom: b(146) }}>
        <Toy name="dome-big" sizes="(min-width: 1024px) 160px, 128px" className="h-auto w-full" />
      </div>
      <div className="absolute left-[87.5%] w-14 -translate-x-1/2 sm:w-20 lg:w-24" style={{ bottom: b(140) }}>
        <Toy name="dome-small" sizes="96px" className="h-auto w-full" />
      </div>
      <div className="absolute left-[95%] w-8 -translate-x-1/2 sm:w-11 lg:w-12" style={{ bottom: b(137) }}>
        <Toy name="dish" sizes="48px" className="h-auto w-full" />
      </div>

      {/* permukaan depan */}
      <svg viewBox="0 0 1440 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fs-front" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ff9c55" />
            <stop offset="1" stopColor="#f2813a" />
          </linearGradient>
        </defs>
        <path d="M0 184 C 320 170 640 174 960 180 C 1180 184 1340 176 1440 178 V230 H0 Z" fill="url(#fs-front)" />
        <path d="M0 184 C 320 170 640 174 960 180 C 1180 184 1340 176 1440 178" fill="none" stroke="#fff" strokeWidth="3" opacity="0.38" />
        <Crater x={150} y={204} rx={40} ry={7} dark="#e2702c" rim="#ffbd8a" />
        <Crater x={720} y={212} rx={30} ry={6} dark="#e2702c" rim="#ffbd8a" />
        <Crater x={1180} y={202} rx={46} ry={8} dark="#e2702c" rim="#ffbd8a" />
        <rect x="0" y="222" width="1440" height="8" fill="#d8692c" />
      </svg>
      {[
        ["33%", 196, "w-6 sm:w-8"],
        ["58%", 200, "w-5 sm:w-6"],
        ["96%", 198, "w-7 sm:w-9"],
      ].map(([l, y, w]) => (
        <div key={l as string} className="absolute -translate-x-1/2" style={{ left: l as string, bottom: b(y as number) }}>
          <Rock className={`h-auto ${w}`} />
        </div>
      ))}

      {/* penjelajah melintas: badan + 3 roda terpisah yang berputar (aset mainan t13) */}
      <div className="rover-run absolute left-0 w-[6.5rem] sm:w-32 lg:w-40" style={{ bottom: b(220) }}>
        <div className="rover-bob relative aspect-[420/397]">
          <span className="absolute inset-x-[4%] -bottom-[3%] h-[9%] rounded-[50%] bg-[#8f3f1d]/25 blur-[2px]" />
          <Toy name="rover-body" sizes="(min-width: 1024px) 160px, 128px" className="absolute left-0 top-0 h-auto w-full" />
          {WHEELS.map((x) => (
            <div key={x} className="absolute w-[29.5%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${(x / 4.2).toFixed(2)}%`, top: "84.4%" }}>
              <Toy name="rover-wheel" sizes="48px" className="wheel-spin h-auto w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
