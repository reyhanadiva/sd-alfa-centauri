import { Toy } from "./space/Toy";

/*
  Adegan kaki footer (8 Des 2026, mengacu footer TK Alfa Centauri & English Now): bukit berlapis yang DIGAMBAR
  KODE (bukan satu gambar tempelan), awan menyeberang DI ANTARA bukit belakang dan tengah, pohon, sekolah kecil
  dengan bendera berkibar, dan bus sekolah kuning yang melintas di jalan. Gerak pelan dan berulang; dijeda saat
  footer tidak terlihat (OffscreenPause) dan diam saat "kurangi gerakan".

  Bukit memakai viewBox 1440x230 dengan preserveAspectRatio="none": tinggi bukit pada x% tertentu selalu sama,
  jadi pohon & sekolah bisa diletakkan dengan left:% dan bottom:% (dihitung dari kurva) di semua lebar layar.
*/

const H = 230; // tinggi viewBox
const b = (y: number) => `${(((H - y) / H) * 100).toFixed(2)}%`; // y viewBox -> bottom:%

function Tree({ className = "", tone = 0 }: { className?: string; tone?: 0 | 1 | 2 }) {
  const leaf = [
    ["#3f9d4f", "#5fbf5f", "#9fe07c"],
    ["#368a46", "#4fae55", "#8fd56f"],
    ["#4aa957", "#6fca66", "#b2ea8a"],
  ][tone];
  return (
    <svg viewBox="0 0 60 84" className={className} aria-hidden>
      <rect x="26" y="50" width="8" height="32" rx="4" fill="#8a5a3a" />
      <rect x="26" y="50" width="3.5" height="32" rx="1.75" fill="#a8744d" />
      <circle cx="30" cy="34" r="24" fill={leaf[0]} />
      <circle cx="26" cy="30" r="20" fill={leaf[1]} />
      <ellipse cx="20" cy="22" rx="8" ry="5.5" fill={leaf[2]} opacity="0.75" transform="rotate(-25 20 22)" />
    </svg>
  );
}

function School({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 120" className={className} aria-hidden>
      {/* tiang & bendera (berkibar) */}
      <rect x="73" y="2" width="3" height="40" rx="1.5" fill="#c9ced8" />
      <circle cx="74.5" cy="3" r="3" fill="#ffc83a" />
      <path className="flag-wave" d="M76 6 h22 c-3 4 -3 8 0 12 h-22 z" fill="#ef3b36" />
      <path className="flag-wave" d="M76 12 h21 c-1.5 2 -1.5 4 0 6 h-21 z" fill="#ffffff" />
      {/* atap & badan */}
      <path d="M8 66 L75 30 L142 66 Z" fill="#ef3b36" />
      <path d="M8 66 L75 30 L80 33 L18 66 Z" fill="#ff6b5e" />
      <rect x="18" y="64" width="114" height="52" rx="4" fill="#fff3dc" />
      <rect x="18" y="64" width="114" height="6" fill="#f2dfbd" />
      {/* jam bundar di atap */}
      <circle cx="75" cy="52" r="8" fill="#fff" stroke="#2f63d6" strokeWidth="2.5" />
      <path d="M75 47 V52 L78.5 54" stroke="#1c2671" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* jendela */}
      {[28, 50, 94, 116].map((x) => (
        <g key={x}>
          <rect x={x - 6} y="78" width="14" height="14" rx="3" fill="#48b9f2" />
          <rect x={x - 6} y="78" width="6" height="14" rx="2" fill="#bfe8ff" opacity="0.8" />
        </g>
      ))}
      {/* pintu */}
      <rect x="64" y="84" width="22" height="32" rx="10" fill="#2f63d6" />
      <circle cx="80" cy="101" r="1.6" fill="#ffc83a" />
      <rect x="58" y="114" width="34" height="4" rx="2" fill="#e7d3ae" />
    </svg>
  );
}

function Bus({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 176 86" className="h-auto w-full" aria-hidden>
      <ellipse cx="88" cy="80" rx="76" ry="5" fill="#2b5d2e" opacity="0.22" />
      {/* badan */}
      <path d="M10 18 Q10 8 20 8 H140 Q152 8 158 20 L168 44 Q171 50 171 56 V64 Q171 70 165 70 H14 Q8 70 8 64 V20 Z" fill="#ffc83a" />
      <path d="M8 52 H171 V64 Q171 70 165 70 H14 Q8 70 8 64 Z" fill="#f2a900" />
      <path d="M14 10 H140 Q150 10 155 19 L157 23 H12 V14 Q12 10 14 10 Z" fill="#ffe08a" opacity="0.7" />
      {/* jendela */}
      {[16, 44, 72, 100].map((x) => (
        <g key={x}>
          <rect x={x} y="22" width="22" height="20" rx="4" fill="#48b9f2" />
          <path d={`M${x + 3} 39 L${x + 12} 25 H${x + 17} L${x + 8} 39 Z`} fill="#bfe8ff" opacity="0.75" />
        </g>
      ))}
      {/* kaca depan & pintu */}
      <path d="M130 22 H146 Q150 22 152 26 L161 44 H130 Z" fill="#48b9f2" />
      <path d="M134 41 L141 25 H145 L138 41 Z" fill="#bfe8ff" opacity="0.75" />
      <rect x="128" y="22" width="2" height="30" fill="#e09c00" />
      {/* lampu, bemper */}
      <rect x="163" y="50" width="7" height="6" rx="2" fill="#fff6c8" />
      <rect x="152" y="63" width="20" height="5" rx="2.5" fill="#9aa3b5" />
      <rect x="6" y="63" width="14" height="5" rx="2.5" fill="#9aa3b5" />
      <rect x="10" y="46" width="5" height="6" rx="1.5" fill="#ef3b36" />
      {/* tulisan di badan bus */}
      <text x="71" y="50.5" textAnchor="middle" textLength="104" lengthAdjust="spacingAndGlyphs" className="fill-navy-900 font-display text-[7.5px] font-black">
        {label}
      </text>
      {/* roda (berputar) */}
      {[38, 136].map((x) => (
        <g key={x} className="wheel">
          <circle cx={x} cy="70" r="12" fill="#1c2671" />
          <circle cx={x} cy="70" r="6.5" fill="#d9dee8" />
          <path d={`M${x - 6} 70 H${x + 6} M${x} 64 V76`} stroke="#1c2671" strokeWidth="2" />
          <circle cx={x} cy="70" r="2" fill="#1c2671" />
        </g>
      ))}
    </svg>
  );
}

const CLOUDS = [
  { name: "cloud-wide", w: "w-16 sm:w-24 lg:w-28", bottom: "64%", dur: "64s", delay: "-12s", rest: "12vw", o: "opacity-95" },
  { name: "cloud-small", w: "w-12 sm:w-16 lg:w-20", bottom: "74%", dur: "82s", delay: "-50s", rest: "58vw", o: "opacity-90" },
  // satu awan rendah: bagian bawahnya tertutup bukit tengah, memberi kesan kedalaman
  { name: "cloud-mid", w: "w-16 sm:w-20 lg:w-24", bottom: "40%", dur: "72s", delay: "-30s", rest: "40vw", o: "opacity-85" },
] as const;

export function FooterScene({ busLabel }: { busLabel: string }) {
  return (
    <div aria-hidden className="pointer-events-none relative h-[150px] overflow-hidden sm:h-[190px] lg:h-[220px]">
      {/* matahari mengintip dari balik bukit, sinarnya berputar sangat pelan (acuan: footer English Now) */}
      <div className="absolute left-[58%] top-[54%] size-0">
        <div className="spin absolute left-0 top-0 size-[13rem] -translate-x-1/2 -translate-y-1/2 opacity-70 sm:size-[17rem] lg:size-[19rem] [background:repeating-conic-gradient(from_0deg,rgb(255_226_120/0.32)_0deg_5deg,transparent_5deg_15deg)] [mask-image:radial-gradient(closest-side,black_10%,transparent_92%)]" style={{ "--dur": "160s" } as React.CSSProperties} />
        <div className="absolute left-0 top-0 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff8c8_0%,#ffe27a_42%,rgb(255_226_122/0)_70%)] sm:size-36" />
      </div>
      {/* bukit belakang (berkabut) */}
      <svg viewBox="0 0 1440 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fs-back" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d4efbf" />
            <stop offset="1" stopColor="#b7e09b" />
          </linearGradient>
        </defs>
        <path d="M0 112 C 170 64 360 70 540 100 C 720 130 900 66 1100 72 C 1260 77 1380 92 1440 100 V230 H0 Z" fill="url(#fs-back)" />
      </svg>

      {/* awan menyeberang di antara bukit belakang dan bukit tengah */}
      {CLOUDS.map((c) => (
        <div key={c.name} className="cloud-cross absolute left-0" style={{ bottom: c.bottom, "--dur": c.dur, "--delay": c.delay, "--rest": c.rest } as React.CSSProperties}>
          <div className="cloud-bob" style={{ "--bob": "10s" } as React.CSSProperties}>
            <Toy name={c.name} sizes="160px" className={`h-auto ${c.w} ${c.o}`} />
          </div>
        </div>
      ))}

      {/* pohon di bukit belakang (di depan awan) */}
      <div className="absolute left-[9%]" style={{ bottom: b(86) }}>
        <Tree tone={1} className="w-7 sm:w-9" />
      </div>
      <div className="absolute left-[71%]" style={{ bottom: b(80) }}>
        <Tree tone={1} className="w-6 sm:w-8" />
      </div>

      {/* bukit tengah + sekolah + pohon */}
      <svg viewBox="0 0 1440 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fs-mid" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#a8dc86" />
            <stop offset="1" stopColor="#86c96b" />
          </linearGradient>
        </defs>
        <path d="M0 150 C 220 114 470 118 720 140 C 960 160 1180 112 1440 124 V230 H0 Z" fill="url(#fs-mid)" />
      </svg>
      <div className="absolute left-[76%] w-[5.5rem] -translate-x-1/2 sm:w-28 lg:w-32" style={{ bottom: b(136) }}>
        <School className="h-auto w-full" />
      </div>
      <div className="absolute left-[20%]" style={{ bottom: b(128) }}>
        <Tree className="w-9 sm:w-12" />
      </div>
      <div className="absolute left-[25%]" style={{ bottom: b(126) }}>
        <Tree tone={2} className="w-7 sm:w-9" />
      </div>
      <div className="absolute left-[89%]" style={{ bottom: b(125) }}>
        <Tree className="w-8 sm:w-11" />
      </div>
      <div className="absolute left-[54%] hidden sm:block" style={{ bottom: b(146) }}>
        <Tree tone={2} className="w-8" />
      </div>

      {/* bukit depan + jalan */}
      <svg viewBox="0 0 1440 230" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="fs-front" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#77c766" />
            <stop offset="1" stopColor="#5cb355" />
          </linearGradient>
        </defs>
        <path d="M0 182 C 300 164 600 170 900 177 C 1150 183 1320 172 1440 174 V230 H0 Z" fill="url(#fs-front)" />
        <rect x="0" y="198" width="1440" height="18" fill="#8d97a9" />
        <rect x="0" y="198" width="1440" height="2.5" fill="#b5bdcc" />
        <path d="M0 207 H1440" stroke="#fff" strokeWidth="2" strokeDasharray="22 22" opacity="0.85" />
        <rect x="0" y="216" width="1440" height="14" fill="#3b8f45" /><rect x="0" y="226" width="1440" height="4" fill="#2f7d3b" />
      </svg>
      {/* semak berbunga di bukit depan */}
      {[
        ["12%", 184, "#ef3b36"],
        ["41%", 178, "#ffc83a"],
        ["64%", 182, "#ffffff"],
        ["93%", 178, "#ff8a3d"],
      ].map(([l, y, c]) => (
        <svg key={l as string} viewBox="0 0 54 26" className="absolute w-10 -translate-x-1/2 sm:w-12" style={{ left: l as string, bottom: b(y as number) }}>
          <ellipse cx="16" cy="18" rx="15" ry="10" fill="#4ea84f" />
          <ellipse cx="36" cy="16" rx="17" ry="12" fill="#5cb955" />
          <ellipse cx="30" cy="11" rx="9" ry="5" fill="#86d27a" opacity="0.7" />
          <circle cx="22" cy="12" r="2.6" fill={c as string} />
          <circle cx="40" cy="9" r="2.6" fill={c as string} />
          <circle cx="44" cy="17" r="2.2" fill={c as string} />
        </svg>
      ))}

      {/* bus sekolah melintas */}
      <div className="bus-run absolute left-0 w-[7.5rem] sm:w-36 lg:w-40" style={{ bottom: b(214) }}>
        <div className="bus-bob">
          <Bus label={busLabel} />
        </div>
      </div>
    </div>
  );
}
