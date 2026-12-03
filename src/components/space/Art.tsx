// Ilustrasi angkasa SD Alfa Centauri: roket merah-putih, astronot, alien di UFO, planet bercincin, bulan, satelit, komet.
// Gaya: datar dengan gradasi lembut dan satu sorot cahaya dari kiri atas, garis tepi tidak dipakai (bukan kartun tebal).
// Semua dekoratif (aria-hidden). `uid` wajib unik per salinan di halaman: id gradasi SVG tidak boleh bentrok,
// karena gradasi di SVG yang sedang disembunyikan (display:none) tidak bisa dipinjam salinan lain.
// Gerak (nyala api, lambaian, lampu UFO berkedip) memakai kelas di globals.css dan berhenti saat "reduce motion".

type P = { uid: string; className?: string; style?: React.CSSProperties };

export function Rocket({ uid, className = "", style, flame = true }: P & { flame?: boolean }) {
  const g = (n: string) => `rk-${n}-${uid}`;
  return (
    <svg viewBox="0 0 100 210" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("body")} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f4f6fd" />
          <stop offset="1" stopColor="#c9d0e8" />
        </linearGradient>
        <linearGradient id={g("red")} x1="0" x2="1">
          <stop offset="0" stopColor="#ff7a6b" />
          <stop offset=".5" stopColor="#f2463d" />
          <stop offset="1" stopColor="#b8262b" />
        </linearGradient>
        <radialGradient id={g("glass")} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#bfe3ff" />
          <stop offset=".45" stopColor="#4884fe" />
          <stop offset="1" stopColor="#1a2160" />
        </radialGradient>
        <linearGradient id={g("fo")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd96b" />
          <stop offset=".45" stopColor="#ff9a3d" />
          <stop offset="1" stopColor="#ff5a4e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g("fi")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#fff1b8" />
          <stop offset="1" stopColor="#ffd96b" stopOpacity="0" />
        </linearGradient>
      </defs>
      {flame && (
        <g className="rk-flame" style={{ transformOrigin: "50px 154px" }}>
          <path d="M36 152 C38 176 46 196 50 208 C54 196 62 176 64 152 Z" fill={`url(#${g("fo")})`} />
          <path d="M42 152 C43 168 47 182 50 190 C53 182 57 168 58 152 Z" fill={`url(#${g("fi")})`} />
        </g>
      )}
      {/* sirip */}
      <path d="M31 104 C20 116 13 132 12 150 C12 156 17 158 22 154 L33 144 Z" fill={`url(#${g("red")})`} />
      <path d="M69 104 C80 116 87 132 88 150 C88 156 83 158 78 154 L67 144 Z" fill={`url(#${g("red")})`} />
      {/* nosel */}
      <path d="M37 144 H63 L60 154 H40 Z" fill="#8a93b8" />
      <path d="M40 154 H60 L58 157 H42 Z" fill="#5d6694" />
      {/* badan */}
      <path d="M50 6 C71 26 74 66 71 106 L68 146 H32 L29 106 C26 66 29 26 50 6 Z" fill={`url(#${g("body")})`} />
      {/* kerucut hidung */}
      <path d="M50 6 C61 16 67 30 69.4 46 H30.6 C33 30 39 16 50 6 Z" fill={`url(#${g("red")})`} />
      <path d="M30.6 46 H69.4 L69.7 50 H30.3 Z" fill="#b8262b" opacity=".35" />
      {/* pita */}
      <path d="M29.6 122 H70.4 L69.9 131 H30.1 Z" fill={`url(#${g("red")})`} />
      {/* jendela */}
      <circle cx="50" cy="80" r="15" fill="#d5dcf0" />
      <circle cx="50" cy="80" r="11.5" fill={`url(#${g("glass")})`} />
      <path d="M43 75 A8 8 0 0 1 52 71" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".85" />
      {/* sirip tengah */}
      <path d="M47 118 H53 V152 Q50 156 47 152 Z" fill="#b8262b" />
      {/* bayangan sisi kanan + sorot kiri */}
      <path d="M58 14 C70 32 73 66 70 106 L67.6 146 H60 C64 110 66 60 58 14 Z" fill="#1a2160" opacity=".07" />
      <path d="M38 30 C34 52 33 80 35 110" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".9" />
    </svg>
  );
}

export function Astronaut({ uid, className = "", style }: P) {
  const g = (n: string) => `as-${n}-${uid}`;
  return (
    <svg viewBox="0 0 150 180" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("suit")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#eef1fa" />
          <stop offset="1" stopColor="#c6cde6" />
        </linearGradient>
        <linearGradient id={g("visor")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2a347e" />
          <stop offset=".55" stopColor="#5b4fcf" />
          <stop offset="1" stopColor="#ff9ec4" />
        </linearGradient>
      </defs>
      {/* ransel */}
      <rect x="38" y="62" width="74" height="70" rx="18" fill="#c6cde6" />
      {/* kaki */}
      <path d="M56 128 C52 142 50 152 52 162 C53 168 66 168 67 162 L70 132 Z" fill={`url(#${g("suit")})`} />
      <path d="M94 128 C100 140 104 150 104 160 C104 166 92 168 90 162 L82 132 Z" fill={`url(#${g("suit")})`} />
      <path d="M50 160 H69 V168 Q60 172 50 168 Z" fill="#8a93b8" />
      <path d="M88 160 H106 V167 Q97 171 88 168 Z" fill="#8a93b8" />
      {/* badan */}
      <rect x="46" y="70" width="58" height="66" rx="22" fill={`url(#${g("suit")})`} />
      <rect x="62" y="92" width="26" height="18" rx="5" fill="#dfe4f3" />
      <circle cx="69" cy="101" r="3" fill="#f2463d" />
      <circle cx="77" cy="101" r="3" fill="#ffc93c" />
      <circle cx="85" cy="101" r="1.8" fill="#2fb894" />
      {/* lengan kanan (diam) */}
      <path d="M100 80 C114 86 120 98 118 112" stroke={`url(#${g("suit")})`} strokeWidth="15" strokeLinecap="round" fill="none" />
      <circle cx="118" cy="114" r="8.5" fill="#dfe4f3" />
      {/* lengan kiri melambai */}
      <g className="astro-wave" style={{ transformOrigin: "50px 82px" }}>
        <path d="M50 82 C36 78 28 66 28 52" stroke={`url(#${g("suit")})`} strokeWidth="15" strokeLinecap="round" fill="none" />
        <circle cx="28" cy="48" r="8.5" fill="#dfe4f3" />
      </g>
      {/* lambang bintang di lengan */}
      <path d="M108 92 l1.6 3.4 3.7.4-2.8 2.5.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.8-2.5 3.7-.4Z" fill="#ffc93c" />
      {/* helm */}
      <circle cx="75" cy="46" r="38" fill={`url(#${g("suit")})`} />
      <rect x="44" y="24" width="62" height="46" rx="23" fill={`url(#${g("visor")})`} />
      <path d="M54 38 C58 31 66 28 74 28" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
      <circle cx="94" cy="58" r="3" fill="#fff" opacity=".7" />
      <circle cx="75" cy="8" r="4.5" fill="#ffc93c" />
      <path d="M75 12 V18" stroke="#c6cde6" strokeWidth="3" />
    </svg>
  );
}

export function UfoAlien({ uid, className = "", style, beam = false }: P & { beam?: boolean }) {
  const g = (n: string) => `uf-${n}-${uid}`;
  return (
    <svg viewBox="0 0 180 150" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("saucer")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f6fd" />
          <stop offset=".5" stopColor="#b9c2df" />
          <stop offset="1" stopColor="#6f78a3" />
        </linearGradient>
        <radialGradient id={g("dome")} cx=".35" cy=".25" r=".9">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".75" />
          <stop offset=".4" stopColor="#bfe3ff" stopOpacity=".35" />
          <stop offset="1" stopColor="#7fc8ff" stopOpacity=".25" />
        </radialGradient>
        <radialGradient id={g("head")} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#b5f2d9" />
          <stop offset=".6" stopColor="#4fcf9f" />
          <stop offset="1" stopColor="#1f8f6c" />
        </radialGradient>
        <linearGradient id={g("beam")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe89a" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffe89a" stopOpacity="0" />
        </linearGradient>
      </defs>
      {beam && <path className="ufo-beam" d="M70 98 L110 98 L150 150 L30 150 Z" fill={`url(#${g("beam")})`} />}
      {/* alien */}
      <g>
        <path d="M80 30 L74 16" stroke="#2fb894" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M100 30 L106 16" stroke="#2fb894" strokeWidth="2.5" strokeLinecap="round" />
        <circle className="ufo-light" cx="73" cy="14" r="4" fill="#ffd96b" />
        <circle className="ufo-light" cx="107" cy="14" r="4" fill="#ffd96b" style={{ animationDelay: ".6s" }} />
        <ellipse cx="90" cy="50" rx="21" ry="22" fill={`url(#${g("head")})`} />
        <ellipse cx="82" cy="49" rx="5.5" ry="7" fill="#14206b" />
        <ellipse cx="98" cy="49" rx="5.5" ry="7" fill="#14206b" />
        <circle cx="84" cy="46.5" r="2" fill="#fff" />
        <circle cx="100" cy="46.5" r="2" fill="#fff" />
        <path d="M85 60 Q90 64 95 60" stroke="#14206b" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <ellipse cx="76" cy="57" rx="3.5" ry="2" fill="#ff9ec4" opacity=".7" />
        <ellipse cx="104" cy="57" rx="3.5" ry="2" fill="#ff9ec4" opacity=".7" />
      </g>
      {/* kubah kaca */}
      <path d="M52 78 C52 40 68 20 90 20 C112 20 128 40 128 78 Z" fill={`url(#${g("dome")})`} stroke="#ffffff" strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M62 56 C64 42 72 32 82 28" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
      {/* piring */}
      <ellipse cx="90" cy="84" rx="78" ry="20" fill={`url(#${g("saucer")})`} />
      <ellipse cx="90" cy="78" rx="62" ry="10" fill="#ffffff" opacity=".55" />
      <path d="M14 86 Q90 112 166 86 Q150 102 90 104 Q30 102 14 86 Z" fill="#4c5487" />
      {[30, 58, 90, 122, 150].map((x, i) => (
        <circle key={x} className="ufo-light" cx={x} cy={x === 90 ? 96 : x === 58 || x === 122 ? 94 : 89} r="4.2" fill={["#ff5a4e", "#ffc93c", "#5fe3c0", "#ffc93c", "#ff5a4e"][i]} style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
    </svg>
  );
}

export function RingPlanet({
  uid, className = "", style,
  colors = ["#ffe1d8", "#ff8a6b", "#7a2f3c"], ring = "#ffd2a8",
}: P & { colors?: [string, string, string]; ring?: string }) {
  const g = (n: string) => `rp-${n}-${uid}`;
  return (
    <svg viewBox="0 0 220 150" aria-hidden className={className} style={style}>
      <defs>
        <radialGradient id={g("ball")} cx=".32" cy=".28" r=".85">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset=".55" stopColor={colors[1]} />
          <stop offset="1" stopColor={colors[2]} />
        </radialGradient>
        <clipPath id={g("clip")}><circle cx="110" cy="75" r="48" /></clipPath>
        <clipPath id={g("front")}><rect x="0" y="75" width="220" height="80" /></clipPath>
      </defs>
      <g transform="rotate(-14 110 75)">
        <ellipse cx="110" cy="75" rx="100" ry="24" fill="none" stroke={ring} strokeWidth="9" opacity=".55" />
      </g>
      <circle cx="110" cy="75" r="48" fill={`url(#${g("ball")})`} />
      <g clipPath={`url(#${g("clip")})`} opacity=".22">
        <path d="M50 58 Q110 46 170 58" stroke="#fff" strokeWidth="6" fill="none" />
        <path d="M50 84 Q110 72 170 84" stroke="#7a2f3c" strokeWidth="7" fill="none" />
        <path d="M50 100 Q110 90 170 100" stroke="#fff" strokeWidth="4" fill="none" />
      </g>
      <g transform="rotate(-14 110 75)" clipPath={`url(#${g("front")})`}>
        <ellipse cx="110" cy="75" rx="100" ry="24" fill="none" stroke={ring} strokeWidth="9" />
        <ellipse cx="110" cy="75" rx="88" ry="19" fill="none" stroke="#fff" strokeWidth="2" opacity=".5" />
      </g>
    </svg>
  );
}

export function Moon({ uid, className = "", style }: P) {
  const g = (n: string) => `mn-${n}-${uid}`;
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} style={style}>
      <defs>
        <radialGradient id={g("ball")} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#dcdff0" />
          <stop offset="1" stopColor="#9aa1c7" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${g("ball")})`} />
      <ellipse cx="34" cy="38" rx="9" ry="8" fill="#b9bedb" />
      <ellipse cx="62" cy="62" rx="12" ry="10" fill="#b9bedb" />
      <ellipse cx="64" cy="30" rx="5" ry="4.5" fill="#c5c9e2" />
      <ellipse cx="36" cy="70" rx="5.5" ry="5" fill="#c5c9e2" />
    </svg>
  );
}

export function Satellite({ uid, className = "", style }: P) {
  const g = (n: string) => `st-${n}-${uid}`;
  return (
    <svg viewBox="0 0 170 80" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("panel")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#6f9dff" />
          <stop offset="1" stopColor="#2456c4" />
        </linearGradient>
        <linearGradient id={g("gold")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset=".5" stopColor="#f2b200" />
          <stop offset="1" stopColor="#b8860b" />
        </linearGradient>
      </defs>
      <path d="M58 40 H112" stroke="#9aa1c7" strokeWidth="3" />
      {[0, 1].map((s) => (
        <g key={s} transform={s ? "translate(110 0)" : ""}>
          <rect x="4" y="22" width="52" height="36" rx="3" fill={`url(#${g("panel")})`} />
          <path d="M17 22 V58 M30 22 V58 M43 22 V58 M4 40 H56" stroke="#bfd3ff" strokeWidth="1" opacity=".7" />
        </g>
      ))}
      <rect x="70" y="24" width="30" height="32" rx="6" fill={`url(#${g("gold")})`} />
      <path d="M85 24 V12" stroke="#9aa1c7" strokeWidth="2.5" />
      <path d="M74 12 Q85 2 96 12 Z" fill="#dfe4f3" />
      <circle className="ufo-light" cx="85" cy="62" r="3" fill="#ff5a4e" />
    </svg>
  );
}

export function Comet({ uid, className = "", style }: P) {
  const g = (n: string) => `cm-${n}-${uid}`;
  return (
    <svg viewBox="0 0 220 40" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("tail")} x1="1" x2="0">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".35" stopColor="#ffd96b" stopOpacity=".7" />
          <stop offset="1" stopColor="#ff8a6b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M200 20 L10 8 Q4 20 10 32 Z" fill={`url(#${g("tail")})`} />
      <circle cx="200" cy="20" r="9" fill="#fff6d6" />
      <circle cx="200" cy="20" r="16" fill="#ffd96b" opacity=".25" />
    </svg>
  );
}

export function Sparkle({ className = "", style, color = "currentColor" }: { className?: string; style?: React.CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} style={style}>
      <path d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z" fill={color} />
    </svg>
  );
}

export function Trophy({ uid, className = "", style }: P) {
  const g = (n: string) => `tr-${n}-${uid}`;
  return (
    <svg viewBox="0 0 120 140" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("gold")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".45" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#c98a00" />
        </linearGradient>
      </defs>
      <path d="M30 22 C10 22 8 52 34 58" stroke={`url(#${g("gold")})`} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M90 22 C110 22 112 52 86 58" stroke={`url(#${g("gold")})`} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M28 12 H92 V40 C92 62 78 76 60 76 C42 76 28 62 28 40 Z" fill={`url(#${g("gold")})`} />
      <path d="M52 76 H68 L70 96 H50 Z" fill="#e0a800" />
      <rect x="36" y="96" width="48" height="12" rx="4" fill={`url(#${g("gold")})`} />
      <rect x="28" y="108" width="64" height="18" rx="5" fill="#2a347e" />
      <rect x="44" y="113" width="32" height="7" rx="2" fill="#ffc93c" opacity=".8" />
      <path d="M60 26 l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4Z" fill="#fff6d6" />
      <path d="M36 18 C36 40 40 56 50 66" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />
    </svg>
  );
}
