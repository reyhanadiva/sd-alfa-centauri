import { Toy } from "./space/Toy";

/*
  Adegan kaki footer: "pangkalan antariksa mainan" di permukaan planet jingga (8 Des 2026; ide adegan berlapis yang
  hidup dipertahankan, tema disesuaikan: bukit & bus -> permukaan planet & penjelajah). Semua digambar kode (SVG)
  supaya menyatu, tanpa tulisan:
  - lapisan permukaan planet berkawah (jauh, tengah, depan) dengan kilap plastik di tepi atas;
  - awan mainan menyeberang di antara lapisan jauh dan tengah (langit "wallpaper" mainan), planet biru kecil;
  - pangkalan: kubah kaca, menara antena dengan lampu berkedip, piringan satelit bergoyang, bendera bintang;
  - penjelajah (rover) melintas pelan, roda berputar, antena bergoyang.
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

function Dome({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 78" className={className} aria-hidden>
      <defs>
        <linearGradient id="fs-glass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e6f6ff" />
          <stop offset="0.55" stopColor="#9fdcff" />
          <stop offset="1" stopColor="#5cbcf0" />
        </linearGradient>
      </defs>
      <path d="M12 62 A48 48 0 0 1 108 62 Z" fill="url(#fs-glass)" opacity="0.92" />
      <path d="M26 50 A34 34 0 0 1 52 22" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <path d="M60 14 V62 M30 30 Q60 44 90 30" fill="none" stroke="#fff" strokeWidth="1.6" opacity="0.5" />
      <rect x="6" y="60" width="108" height="12" rx="6" fill="#ffffff" />
      <rect x="6" y="66" width="108" height="6" rx="3" fill="#ef3b36" />
      <circle cx="30" cy="66" r="2" fill="#ffc83a" />
      <circle cx="90" cy="66" r="2" fill="#ffc83a" />
    </svg>
  );
}

function Tower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 120" className={className} aria-hidden>
      <path d="M12 118 L20 20 L28 118" fill="none" stroke="#e8edf5" strokeWidth="4" strokeLinejoin="round" />
      <path d="M14 96 L26 80 M14 72 L25 58 M16 50 L24 38 M26 96 L14 80 M26 72 L15 58 M24 50 L16 38" stroke="#c9d1de" strokeWidth="2" />
      <circle cx="20" cy="16" r="6" fill="#ef3b36" className="beacon" />
      <circle cx="18" cy="14" r="2" fill="#fff" opacity="0.8" />
    </svg>
  );
}

function Dish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 80" className={className} aria-hidden>
      <rect x="31" y="44" width="8" height="34" rx="3" fill="#c9d1de" />
      <rect x="20" y="72" width="30" height="7" rx="3.5" fill="#e8edf5" />
      <g className="dish-sway">
        <path d="M8 18 Q35 62 62 18 Z" fill="#ffffff" />
        <path d="M8 18 Q35 62 62 18" fill="none" stroke="#c9d1de" strokeWidth="2" />
        <path d="M35 34 L46 10" stroke="#9aa3b5" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="46" cy="9" r="3.5" fill="#ffc83a" />
      </g>
    </svg>
  );
}

function Flag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 70" className={className} aria-hidden>
      <rect x="4" y="4" width="3" height="64" rx="1.5" fill="#e8edf5" />
      <circle cx="5.5" cy="4" r="3" fill="#ffc83a" />
      <g className="flag-wave">
        <path d="M7 7 h30 c-3 6 -3 12 0 18 h-30 z" fill="#4a84f8" />
        <path d="M20 10.5 l1.9 3.9 4.3.6 -3.1 3 .7 4.3 -3.8-2 -3.8 2 .7-4.3 -3.1-3 4.3-.6 z" fill="#ffc83a" />
      </g>
    </svg>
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

function Rover() {
  return (
    <svg viewBox="0 0 170 112" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="fs-cockpit" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e6f6ff" />
          <stop offset="0.6" stopColor="#8fd5ff" />
          <stop offset="1" stopColor="#48b9f2" />
        </linearGradient>
      </defs>
      <ellipse cx="86" cy="106" rx="72" ry="5" fill="#8f3f1d" opacity="0.28" />
      {/* panel surya di atas modul belakang */}
      <rect x="44" y="24" width="4" height="16" rx="2" fill="#c9d1de" />
      <rect x="18" y="12" width="56" height="14" rx="3.5" fill="#2f63d6" />
      <path d="M32 12 V26 M46 12 V26 M60 12 V26 M18 19 H74" stroke="#9fdcff" strokeWidth="1.4" opacity="0.8" />
      {/* antena bergoyang */}
      <g className="antenna-sway">
        <path d="M76 40 L82 12" stroke="#9aa3b5" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="82.5" cy="10" r="4.5" fill="#ef3b36" />
      </g>
      {/* modul belakang kuning */}
      <rect x="20" y="38" width="64" height="26" rx="10" fill="#ffc83a" />
      <rect x="24" y="41" width="56" height="6" rx="3" fill="#ffe08a" opacity="0.8" />
      <path d="M32 52 H48 M32 57 H48" stroke="#e09c00" strokeWidth="2.5" strokeLinecap="round" />
      {/* kokpit gelembung kaca */}
      <path d="M86 62 A32 34 0 0 1 150 62 Z" fill="url(#fs-cockpit)" />
      <path d="M96 52 A22 24 0 0 1 116 34" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      <rect x="118" y="46" width="4" height="14" rx="2" fill="#2f63d6" opacity="0.6" />
      <circle cx="120" cy="45" r="3.5" fill="#ef3b36" opacity="0.8" />
      {/* sasis */}
      <rect x="12" y="60" width="146" height="20" rx="10" fill="#ffffff" />
      <rect x="12" y="72" width="146" height="8" rx="4" fill="#ef3b36" />
      <rect x="18" y="62" width="134" height="4" rx="2" fill="#fff" />
      <circle cx="154" cy="66" r="4" fill="#ffe27a" />
      {/* suspensi & roda (berputar) */}
      <path d="M36 78 V88 M85 78 V88 M134 78 V88" stroke="#9aa3b5" strokeWidth="5" strokeLinecap="round" />
      {[36, 85, 134].map((x) => (
        <g key={x} className="wheel">
          <circle cx={x} cy="90" r="16" fill="#1c2671" />
          <circle cx={x} cy="90" r="16" fill="none" stroke="#3a4796" strokeWidth="3.5" strokeDasharray="4.5 4" />
          <circle cx={x} cy="90" r="7.5" fill="#d9dee8" />
          <path d={`M${x - 7} 90 H${x + 7} M${x} 83 V97`} stroke="#1c2671" strokeWidth="2.2" />
        </g>
      ))}
    </svg>
  );
}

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
      <div className="absolute left-[70%] w-5 -translate-x-1/2 sm:w-7" style={{ bottom: b(150) }}>
        <Tower className="h-auto w-full" />
      </div>
      <div className="absolute left-[78%] w-24 -translate-x-1/2 sm:w-32 lg:w-36" style={{ bottom: b(146) }}>
        <Dome className="h-auto w-full" />
      </div>
      <div className="absolute left-[86.5%] w-14 -translate-x-1/2 sm:w-20" style={{ bottom: b(141) }}>
        <Dome className="h-auto w-full" />
      </div>
      <div className="absolute left-[93%] w-9 -translate-x-1/2 sm:w-12" style={{ bottom: b(138) }}>
        <Dish className="h-auto w-full" />
      </div>
      <div className="absolute left-[64%] w-6 -translate-x-1/2 sm:w-8" style={{ bottom: b(148) }}>
        <Flag className="h-auto w-full" />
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

      {/* penjelajah melintas */}
      <div className="rover-run absolute left-0 w-[6.5rem] sm:w-32 lg:w-36" style={{ bottom: b(219) }}>
        <div className="rover-bob">
          <Rover />
        </div>
      </div>
    </div>
  );
}
