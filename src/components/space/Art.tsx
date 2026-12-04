// Ilustrasi angkasa SD Alfa Centauri: roket merah-putih, astronot, alien di UFO, planet bercincin, bulan, satelit, komet.
// Gaya "storybook" halus: cahaya utama hangat dari kiri atas, cahaya pantul biru dari kanan (rim light), bayangan lembut,
// detail kecil (paku keling, sambungan panel, pantulan bintang di kaca) dan tekstur titik halus (stipple) pada planet/bulan.
// Tekstur memakai <pattern> statis (bukan filter turbulence) supaya ringan saat dianimasikan.
// Semua dekoratif (aria-hidden). `uid` wajib unik per salinan di halaman: id gradasi SVG tidak boleh bentrok,
// karena gradasi di SVG yang sedang disembunyikan (display:none) tidak bisa dipinjam salinan lain.
// Gerak kecil (api berkedip, lambaian, mata berkedip, antena bergoyang, permukaan planet berputar, kilau kaca) memakai
// kelas di globals.css dan berhenti saat "kurangi gerakan" aktif atau saat bagian itu tidak terlihat.

type P = { uid: string; className?: string; style?: React.CSSProperties };

/* bintang lima sudut (untuk lambang sekolah di roket/astronot) */
function starPath(cx: number, cy: number, R: number, r = R * 0.45) {
  let d = "";
  for (let k = 0; k < 10; k++) {
    const rad = k % 2 ? r : R;
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    d += `${k ? "L" : "M"}${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`;
  }
  return d + "Z";
}

/* gelombang horizontal yang berulang tiap `wl` satuan: dipakai untuk pita permukaan planet yang "berputar" */
function wave(y: number, amp: number, wl: number, x0: number, x1: number) {
  let d = `M${x0} ${y}`;
  let up = true;
  for (let x = x0; x < x1; x += wl / 2) {
    d += ` Q${x + wl / 4} ${y + (up ? -amp : amp)} ${x + wl / 2} ${y}`;
    up = !up;
  }
  return d;
}

function Stipple({ id, color = "#fff", opacity = 0.16, size = 5 }: { id: string; color?: string; opacity?: number; size?: number }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
      <circle cx={size * 0.25} cy={size * 0.3} r={size * 0.12} fill={color} opacity={opacity} />
      <circle cx={size * 0.75} cy={size * 0.8} r={size * 0.08} fill={color} opacity={opacity * 0.8} />
    </pattern>
  );
}

/* ------------------------------------------------------------------ ROKET */
export function Rocket({ uid, className = "", style, flame = true }: P & { flame?: boolean }) {
  const g = (n: string) => `rk-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const body = "M50 5 C72 25 75 66 72 106 L68.5 145 H31.5 L28 106 C25 66 28 25 50 5 Z";
  return (
    <svg viewBox="0 0 100 210" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("body")} x1="0" x2="1">
          <stop offset="0" stopColor="#dfe5f5" />
          <stop offset=".2" stopColor="#ffffff" />
          <stop offset=".48" stopColor="#f6f7fd" />
          <stop offset=".8" stopColor="#d2d8ee" />
          <stop offset=".94" stopColor="#a9b2d6" />
          <stop offset="1" stopColor="#c8d6ff" />
        </linearGradient>
        <linearGradient id={g("red")} x1="0" x2="1">
          <stop offset="0" stopColor="#ff8f7e" />
          <stop offset=".35" stopColor="#f2463d" />
          <stop offset=".8" stopColor="#c3262c" />
          <stop offset="1" stopColor="#8f1b28" />
        </linearGradient>
        <linearGradient id={g("fin")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8f7e" />
          <stop offset=".5" stopColor="#e8383a" />
          <stop offset="1" stopColor="#8f1b28" />
        </linearGradient>
        <linearGradient id={g("metal")} x1="0" x2="1">
          <stop offset="0" stopColor="#6d759e" />
          <stop offset=".3" stopColor="#dfe3f2" />
          <stop offset=".55" stopColor="#9aa3c8" />
          <stop offset="1" stopColor="#4d5582" />
        </linearGradient>
        <radialGradient id={g("chrome")} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#c3c9e3" />
          <stop offset="1" stopColor="#6d759e" />
        </radialGradient>
        <radialGradient id={g("glass")} cx=".38" cy=".32" r=".85">
          <stop offset="0" stopColor="#d7f0ff" />
          <stop offset=".25" stopColor="#7fb2ff" />
          <stop offset=".62" stopColor="#3a3fae" />
          <stop offset="1" stopColor="#141a52" />
        </radialGradient>
        <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".5" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#c98a00" />
        </linearGradient>
        <linearGradient id={g("fo")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".22" stopColor="#ffb347" />
          <stop offset=".6" stopColor="#ff5a4e" stopOpacity=".85" />
          <stop offset="1" stopColor="#ff3d6e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g("fm")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".4" stopColor="#ffe58a" />
          <stop offset="1" stopColor="#ff9a3d" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={g("glow")} cx=".5" cy=".35" r=".6">
          <stop offset="0" stopColor="#ffb347" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("shade")} x1="0" x2="1">
          <stop offset="0" stopColor="#1a2160" stopOpacity="0" />
          <stop offset="1" stopColor="#1a2160" stopOpacity=".2" />
        </linearGradient>
        <clipPath id={g("bodyclip")}><path d={body} /></clipPath>
        <clipPath id={g("glassclip")}><circle cx="50" cy="80" r="12" /></clipPath>
      </defs>

      {flame && (
        <>
          <ellipse cx="50" cy="176" rx="28" ry="36" fill={u("glow")} />
          <g className="rk-flame" style={{ transformOrigin: "50px 152px" }}>
            <path d="M34 150 C34 172 44 192 50 209 C56 192 66 172 66 150 Z" fill={u("fo")} />
            <path d="M40 150 C40 166 46 182 50 195 C54 182 60 166 60 150 Z" fill={u("fm")} />
            <path d="M45 150 C45 160 48 170 50 177 C52 170 55 160 55 150 Z" fill="#fff" opacity=".9" />
          </g>
          <g fill="#ffd96b">
            <circle className="rk-spark" cx="43" cy="180" r="1.3" />
            <circle className="rk-spark" cx="57" cy="186" r="1" style={{ animationDelay: ".3s" }} />
            <circle className="rk-spark" cx="50" cy="196" r="1.1" style={{ animationDelay: ".6s" }} />
          </g>
        </>
      )}

      {/* sirip samping */}
      <path d="M31 100 C19 112 11 130 10 150 C10 157 16 160 22 155 L33 143 Z" fill={u("fin")} />
      <path d="M31 104 L33 143 L26 149 C27 132 28 116 31 104 Z" fill="#8f1b28" opacity=".35" />
      <path d="M27 109 C20 120 15.5 133 14.5 146" stroke="#ffc2b8" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".75" />
      <path d="M69 100 C81 112 89 130 90 150 C90 157 84 160 78 155 L67 143 Z" fill={u("red")} />
      <path d="M69 100 C81 112 89 130 90 150 C90 157 84 160 78 155 L67 143 Z" fill="#5a0f1c" opacity=".22" />

      {/* nosel */}
      <path d="M36 143 H64 L61 153 H39 Z" fill={u("metal")} />
      <path d="M37.2 146.5 H62.8 M38.2 149.6 H61.8" stroke="#4d5582" strokeWidth=".7" opacity=".55" />
      <path d="M39 153 H61 L59.5 157 H40.5 Z" fill="#3b4270" />

      {/* badan */}
      <path d={body} fill={u("body")} />
      <g clipPath={`url(#${g("bodyclip")})`}>
        <path d="M20 58 H80 M20 112 H80" stroke="#9aa3c8" strokeWidth=".8" opacity=".7" />
        <g fill="#aab3d6">
          {[34, 40, 46, 52, 58, 64].map((x) => (
            <g key={x}>
              <circle cx={x} cy="61" r=".85" />
              <circle cx={x} cy="115.2" r=".85" />
            </g>
          ))}
        </g>
        <rect x="20" y="119" width="60" height="10" fill={u("red")} />
        <path d="M20 129.6 H80" stroke="#fff" strokeWidth=".9" opacity=".7" />
        <rect x="58" y="0" width="22" height="150" fill={u("shade")} />
        <path d="M66 30 C71 56 72 84 70.2 112" stroke="#bcd0ff" strokeWidth="1.2" fill="none" opacity=".85" />
        <path d="M37 26 C33 50 32 82 34 110" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".95" />
        <path d="M34.6 120 V128" stroke="#ffc2b8" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
      </g>

      {/* kerucut hidung */}
      <path d="M50 5 C61.5 15 67.6 29 70 45 H30 C32.4 29 38.5 15 50 5 Z" fill={u("red")} />
      <path d="M50 5 C53 8 55.5 11 57.5 14.5 H42.5 C44.5 11 47 8 50 5 Z" fill="#8f1b28" opacity=".35" />
      <path d="M44 13 C39 21 36 30 34.6 40" stroke="#ffc2b8" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".85" />
      <path d="M30 45 H70 L70.3 49 H29.7 Z" fill="#eef1fa" />
      <path d="M29.7 49 H70.3" stroke="#9aa3c8" strokeWidth=".8" opacity=".7" />

      {/* jendela */}
      <circle cx="50" cy="80" r="16" fill={u("chrome")} />
      <circle cx="50" cy="80" r="13.4" fill="#4d5582" />
      <circle cx="50" cy="80" r="12" fill={u("glass")} />
      <g clipPath={`url(#${g("glassclip")})`}>
        <g fill="#fff" opacity=".85">
          <circle cx="54.5" cy="84.5" r=".6" />
          <circle cx="46" cy="86.5" r=".45" />
          <circle cx="56.5" cy="76" r=".5" />
          <circle cx="51" cy="88.5" r=".35" />
        </g>
        <rect className="rk-glint" x="47" y="62" width="5" height="36" fill="#fff" opacity=".28" transform="rotate(28 50 80)" />
      </g>
      <path d="M42.5 76 A8.5 8.5 0 0 1 51 71.2" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".9" />
      <path d="M57 83.5 A7.5 7.5 0 0 1 53.2 88.2" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity=".5" />
      <g fill="#f4f6fd">
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4 + Math.PI / 8;
          return <circle key={k} cx={50 + 14.7 * Math.cos(a)} cy={80 + 14.7 * Math.sin(a)} r=".85" />;
        })}
      </g>

      {/* lambang bintang sekolah */}
      <path d={starPath(50, 104, 5.4)} fill={u("gold")} />
      <path d={starPath(50, 104, 5.4)} fill="none" stroke="#b8860b" strokeWidth=".5" opacity=".6" />

      {/* sirip tengah */}
      <path d="M47 121 H53 L54.5 152 Q50 157 45.5 152 Z" fill={u("fin")} />
      <path d="M48.6 125 L48.1 150" stroke="#ffc2b8" strokeWidth=".9" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}

/* ------------------------------------------------------------------ ASTRONOT */
export function Astronaut({ uid, className = "", style }: P) {
  const g = (n: string) => `as-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  return (
    <svg viewBox="0 0 150 180" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("suit")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#eef1fa" />
          <stop offset=".85" stopColor="#cfd6ec" />
          <stop offset="1" stopColor="#b3bcdd" />
        </linearGradient>
        <linearGradient id={g("pack")} x1="0" x2="1">
          <stop offset="0" stopColor="#dfe4f3" />
          <stop offset="1" stopColor="#8f98bf" />
        </linearGradient>
        <linearGradient id={g("visor")} x1=".1" y1="0" x2=".9" y2="1">
          <stop offset="0" stopColor="#141a52" />
          <stop offset=".45" stopColor="#3b2f9e" />
          <stop offset=".78" stopColor="#8a4fc9" />
          <stop offset="1" stopColor="#ff9ec4" />
        </linearGradient>
        <radialGradient id={g("vglow")} cx=".85" cy=".9" r=".6">
          <stop offset="0" stopColor="#ffd0e2" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffd0e2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("hshade")} cx=".32" cy=".25" r=".9">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset=".6" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#7d86b3" stopOpacity=".5" />
        </radialGradient>
        <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".5" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#b8860b" />
        </linearGradient>
        <linearGradient id={g("boot")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#9aa3c8" />
          <stop offset="1" stopColor="#4d5582" />
        </linearGradient>
        <radialGradient id={g("glove")} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#aab3d6" />
        </radialGradient>
        <clipPath id={g("vclip")}><rect x="44" y="24" width="62" height="46" rx="23" /></clipPath>
      </defs>

      {/* tali pengaman melayang */}
      <path d="M40 106 C16 112 6 134 -4 168" stroke="#cfd6ec" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M40 106 C16 112 6 134 -4 168" stroke="#8f98bf" strokeWidth="2.4" fill="none" strokeDasharray="1 5" strokeLinecap="round" />

      {/* ransel */}
      <rect x="36" y="60" width="78" height="74" rx="18" fill={u("pack")} />
      <path d="M44 70 V122" stroke="#7d86b3" strokeWidth="1" opacity=".5" />
      <circle className="ufo-light" cx="41" cy="74" r="2.3" fill="#5fe3c0" />
      <circle className="ufo-light" cx="41" cy="82" r="2.3" fill="#ff5a4e" style={{ animationDelay: ".7s" }} />

      {/* kaki */}
      <path d="M56 126 C52 141 50 152 52 162 C53 168 66 168 67 162 L71 130 Z" fill={u("suit")} />
      <path d="M94 126 C100 139 104 150 104 160 C104 166 92 168 90 162 L81 130 Z" fill={u("suit")} />
      <ellipse cx="58.5" cy="146" rx="6.2" ry="4.6" fill="#dfe4f3" />
      <ellipse cx="96.5" cy="146" rx="6.2" ry="4.6" fill="#dfe4f3" />
      <path d="M55 136 Q60.5 138.5 66.5 136 M85 136 Q90.5 138.5 97 136" stroke="#b3bcdd" strokeWidth="1" fill="none" />
      <path d="M49.5 159 H69 V167 Q60 172 49.5 168 Z" fill={u("boot")} />
      <path d="M87.5 159 H106.5 V166.5 Q97 171 87.5 168 Z" fill={u("boot")} />
      <path d="M50 165.5 H68.5 M88 165 H106" stroke="#2a2f5e" strokeWidth=".9" opacity=".5" />

      {/* badan */}
      <rect x="46" y="68" width="58" height="68" rx="22" fill={u("suit")} />
      <path d="M50 84 Q56 88 58.5 96 M100 84 Q94 88 91.5 96" stroke="#c6cde6" strokeWidth="1.2" fill="none" />
      <rect x="47" y="118" width="56" height="7" rx="3" fill="#c6cde6" />
      <rect x="70" y="117.3" width="10" height="8.4" rx="2" fill={u("gold")} />
      <rect x="60" y="87" width="30" height="21" rx="5" fill="#e6eaf7" stroke="#b3bcdd" strokeWidth=".8" />
      <circle cx="67" cy="96" r="2.8" fill="#f2463d" />
      <circle cx="75" cy="96" r="2.8" fill="#ffc93c" />
      <circle cx="83" cy="96" r="2" fill="#2fb894" />
      <rect x="63" y="101.6" width="24" height="2.4" rx="1.2" fill="#4884fe" opacity=".75" />

      {/* lengan kanan (diam) */}
      <path d="M100 80 C114 86 120 98 118 112" stroke={u("suit")} strokeWidth="15" strokeLinecap="round" fill="none" />
      <ellipse cx="118.2" cy="107" rx="8.2" ry="3" fill="#f2463d" transform="rotate(-8 118.2 107)" />
      <circle cx="118" cy="114.5" r="8.5" fill={u("glove")} />
      <path d={starPath(108.5, 92, 4)} fill={u("gold")} />

      {/* lengan kiri melambai */}
      <g className="astro-wave" style={{ transformOrigin: "50px 82px" }}>
        <path d="M50 82 C36 78 28 66 28 52" stroke={u("suit")} strokeWidth="15" strokeLinecap="round" fill="none" />
        <ellipse cx="28.3" cy="57" rx="8" ry="3" fill="#f2463d" transform="rotate(6 28.3 57)" />
        <circle cx="28" cy="47" r="8.5" fill={u("glove")} />
        <circle cx="35.2" cy="46" r="3.2" fill={u("glove")} />
      </g>

      {/* helm */}
      <ellipse cx="75" cy="80" rx="24" ry="6" fill="#c6cde6" />
      <circle cx="38.5" cy="48" r="6" fill="#e3e8f6" stroke="#b3bcdd" strokeWidth=".8" />
      <circle cx="111.5" cy="48" r="6" fill="#e3e8f6" stroke="#b3bcdd" strokeWidth=".8" />
      <circle cx="75" cy="46" r="38" fill={u("suit")} />
      <circle cx="75" cy="46" r="38" fill={u("hshade")} />
      <rect x="41" y="21" width="68" height="52" rx="26" fill={u("gold")} />
      <rect x="44" y="24" width="62" height="46" rx="23" fill={u("visor")} />
      <g clipPath={`url(#${g("vclip")})`}>
        <rect x="44" y="24" width="62" height="46" fill={u("vglow")} />
        <circle cx="93" cy="56" r="5.6" fill="#ffb38a" opacity=".9" />
        <ellipse cx="93" cy="56" rx="10.5" ry="2.8" fill="none" stroke="#ffe0bf" strokeWidth="1.3" opacity=".85" transform="rotate(-16 93 56)" />
        <g fill="#fff" opacity=".85">
          <circle cx="60" cy="58" r=".8" />
          <circle cx="68" cy="64" r=".6" />
          <circle cx="84" cy="36" r=".7" />
          <circle cx="99" cy="44" r=".5" />
          <circle cx="56" cy="50" r=".45" />
        </g>
      </g>
      <path d="M52 40 C54 32 62 27.5 72 27.5" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" fill="none" opacity=".85" />
      <circle cx="78" cy="28.4" r="1.6" fill="#fff" opacity=".8" />
      <path d="M100.5 40 C103 48 102 58 97 64" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".35" />
      {/* antena helm */}
      <path d="M101 17 L106 5" stroke="#c6cde6" strokeWidth="2.4" strokeLinecap="round" />
      <circle className="ufo-light" cx="106.5" cy="4.5" r="3.5" fill="#ff5a4e" />
    </svg>
  );
}

/* ------------------------------------------------------------------ UFO + ALIEN */
export function UfoAlien({ uid, className = "", style, beam = false }: P & { beam?: boolean }) {
  const g = (n: string) => `uf-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const lights: [number, number, string][] = [
    [28, 90, "#ff5a4e"], [56, 96.5, "#ffc93c"], [90, 99.5, "#5fe3c0"], [124, 96.5, "#ffc93c"], [152, 90, "#ff5a4e"],
  ];
  return (
    <svg viewBox="0 0 180 150" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("top")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#dfe4f3" />
          <stop offset="1" stopColor="#9aa3c8" />
        </linearGradient>
        <linearGradient id={g("hull")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5d6694" />
          <stop offset="1" stopColor="#262b58" />
        </linearGradient>
        <linearGradient id={g("band")} x1="0" x2="1">
          <stop offset="0" stopColor="#8a93b8" />
          <stop offset=".3" stopColor="#eef1fa" />
          <stop offset=".62" stopColor="#b3bcdd" />
          <stop offset="1" stopColor="#6d759e" />
        </linearGradient>
        <radialGradient id={g("dome")} cx=".35" cy=".25" r=".9">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".8" />
          <stop offset=".35" stopColor="#cfeaff" stopOpacity=".35" />
          <stop offset="1" stopColor="#7fc8ff" stopOpacity=".3" />
        </radialGradient>
        <radialGradient id={g("head")} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#ffe3c2" />
          <stop offset=".5" stopColor="#ffa25a" />
          <stop offset="1" stopColor="#d9601c" />
        </radialGradient>
        <radialGradient id={g("eye")} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#3a4bb8" />
          <stop offset=".6" stopColor="#14206b" />
          <stop offset="1" stopColor="#0a0f3a" />
        </radialGradient>
        <linearGradient id={g("suit")} x1="0" x2="1">
          <stop offset="0" stopColor="#7cc9ff" />
          <stop offset="1" stopColor="#1a6fd1" />
        </linearGradient>
        <linearGradient id={g("beam")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffe89a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {beam && (
        <g className="ufo-beam">
          <path d="M68 100 L112 100 L156 150 L24 150 Z" fill={u("beam")} />
          <ellipse cx="90" cy="118" rx="29" ry="3.6" fill="none" stroke="#fff6d6" strokeWidth="1" opacity=".55" />
          <ellipse cx="90" cy="134" rx="40" ry="4.6" fill="none" stroke="#fff6d6" strokeWidth="1" opacity=".35" />
        </g>
      )}

      {/* alien */}
      <g className="antenna">
        <path d="M80.5 31 Q76 22 72 16" stroke="#e8742a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle className="ufo-light" cx="71.5" cy="14.5" r="4.2" fill="#ffd96b" />
        <circle cx="70.2" cy="13.2" r="1.3" fill="#fff" opacity=".85" />
      </g>
      <g className="antenna" style={{ animationDelay: "-1.2s" }}>
        <path d="M99.5 31 Q104 22 108 16" stroke="#e8742a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle className="ufo-light" cx="108.5" cy="14.5" r="4.2" fill="#ffd96b" style={{ animationDelay: ".6s" }} />
        <circle cx="107.2" cy="13.2" r="1.3" fill="#fff" opacity=".85" />
      </g>
      <path d="M70 79 C72 69 80 65 90 65 C100 65 108 69 110 79 Z" fill={u("suit")} />
      <path d="M80 67.5 Q90 72 100 67.5" stroke="#d9efff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d={starPath(90, 74.5, 3)} fill="#ffc93c" />
      <ellipse cx="90" cy="48" rx="22" ry="22.5" fill={u("head")} />
      <ellipse cx="81.5" cy="37.5" rx="7" ry="4.2" fill="#fff" opacity=".35" transform="rotate(-22 81.5 37.5)" />
      <g className="blink">
        <ellipse cx="82" cy="48" rx="6" ry="7.5" fill={u("eye")} />
        <ellipse cx="98" cy="48" rx="6" ry="7.5" fill={u("eye")} />
        <circle cx="84.3" cy="45" r="2.2" fill="#fff" />
        <circle cx="100.3" cy="45" r="2.2" fill="#fff" />
        <circle cx="80.7" cy="51.2" r="1" fill="#fff" opacity=".7" />
        <circle cx="96.7" cy="51.2" r="1" fill="#fff" opacity=".7" />
      </g>
      <path d="M85 59 Q90 63.5 95 59" stroke="#14206b" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="75.5" cy="56.5" rx="3.8" ry="2.1" fill="#ff6b6b" opacity=".55" />
      <ellipse cx="104.5" cy="56.5" rx="3.8" ry="2.1" fill="#ff6b6b" opacity=".55" />

      {/* kubah kaca */}
      <path d="M52 78 C52 40 68 20 90 20 C112 20 128 40 128 78 Z" fill={u("dome")} stroke="#ffffff" strokeOpacity=".6" strokeWidth="1.4" />
      <path d="M61 58 C62.5 43 70.5 32 81 27.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity=".75" />
      <path d="M117.5 57 C117.5 50 116 45 113 41" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".4" />
      <ellipse cx="90" cy="78" rx="40" ry="6" fill={u("band")} />

      {/* piring */}
      <ellipse cx="90" cy="84" rx="78" ry="20" fill={u("top")} />
      <ellipse cx="90" cy="79" rx="60" ry="8" fill="#fff" opacity=".5" />
      <path d="M22 84.5 Q90 97 158 84.5" stroke="#9aa3c8" strokeWidth="1" fill="none" opacity=".55" />
      <path d="M12 86 Q90 114 168 86 Q154 104 90 106 Q26 104 12 86 Z" fill={u("hull")} />
      <ellipse className="ufo-beam" cx="90" cy="104" rx="32" ry="4.5" fill="#7fe8ff" opacity=".4" />
      {lights.map(([x, y, c], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="6.5" fill={c} opacity=".22" />
          <circle className="ufo-light" cx={x} cy={y} r="4" fill={c} style={{ animationDelay: `${i * 0.25}s` }} />
          <circle cx={x - 1.2} cy={y - 1.3} r="1.1" fill="#fff" opacity=".8" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ PLANET BERCINCIN */
export function RingPlanet({
  uid, className = "", style,
  colors = ["#ffd9b0", "#ff8a3d", "#a8461a"], ring = "#ffc83a",
}: P & { colors?: [string, string, string]; ring?: string }) {
  const g = (n: string) => `rp-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const [light, , dark] = colors;
  // pita permukaan: [y, amplitudo, panjang gelombang, tebal, warna, opasitas]; panjang gelombang membagi 96 (periode putar)
  const bands: [number, number, number, number, string, number][] = [
    [44, 1.6, 48, 4, light, 0.35],
    [53, 2.2, 32, 6, dark, 0.2],
    [63, 1.4, 48, 3.5, light, 0.3],
    [74, 2.6, 48, 8, dark, 0.22],
    [86, 1.8, 32, 4, light, 0.28],
    [96, 2.2, 24, 6, dark, 0.22],
    [106, 1.4, 48, 3, light, 0.25],
  ];
  const ringSparks = [25, 55, 110, 140, 165].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [110 + 100 * Math.cos(a), 75 + 24 * Math.sin(a)] as const;
  });
  const rings = (front: boolean) => (
    <>
      <ellipse cx="110" cy="75" rx="106" ry="26" fill="none" stroke={ring} strokeWidth="1.4" opacity={front ? 0.55 : 0.3} />
      <ellipse cx="110" cy="75" rx="100" ry="24" fill="none" stroke={ring} strokeWidth="7" opacity={front ? 1 : 0.5} />
      <ellipse cx="110" cy="75" rx="100" ry="24" fill="none" stroke="#fff" strokeWidth="1" opacity={front ? 0.45 : 0.2} strokeDasharray="14 6 3 6" />
      <ellipse cx="110" cy="75" rx="91" ry="21" fill="none" stroke={ring} strokeWidth="2.6" opacity={front ? 0.65 : 0.32} />
      <ellipse cx="110" cy="75" rx="86" ry="19.6" fill="none" stroke="#fff" strokeWidth=".8" opacity={front ? 0.4 : 0.18} />
    </>
  );
  return (
    <svg viewBox="0 0 220 150" aria-hidden className={className} style={style}>
      <defs>
        <radialGradient id={g("ball")} cx=".32" cy=".28" r=".85">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset=".55" stopColor={colors[1]} />
          <stop offset="1" stopColor={colors[2]} />
        </radialGradient>
        <radialGradient id={g("shade")} cx=".3" cy=".25" r="1">
          <stop offset="0" stopColor="#0b1040" stopOpacity="0" />
          <stop offset=".55" stopColor="#0b1040" stopOpacity="0" />
          <stop offset="1" stopColor="#0b1040" stopOpacity=".5" />
        </radialGradient>
        <radialGradient id={g("atm")} cx=".5" cy=".5" r=".5">
          <stop offset=".8" stopColor={light} stopOpacity="0" />
          <stop offset=".86" stopColor={light} stopOpacity=".26" />
          <stop offset="1" stopColor={light} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("hl")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <Stipple id={g("dots")} color="#fff" opacity={0.2} />
        <clipPath id={g("clip")}><circle cx="110" cy="75" r="48" /></clipPath>
        <clipPath id={g("front")}><rect x="-20" y="75" width="260" height="90" /></clipPath>
        <clipPath id={g("back")}><rect x="-20" y="-20" width="260" height="95" /></clipPath>
      </defs>

      <circle cx="110" cy="75" r="60" fill={u("atm")} />
      <g transform="rotate(-14 110 75)" clipPath={`url(#${g("back")})`}>{rings(false)}</g>

      <circle cx="110" cy="75" r="48" fill={u("ball")} />
      <g clipPath={`url(#${g("clip")})`}>
        <g className="pl-spin">
          {bands.map(([y, amp, wl, w, c, o]) => (
            <path key={y} d={wave(y, amp, wl, 0, 360)} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" opacity={o} />
          ))}
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <ellipse cx={66 + 96 * k} cy="88" rx="9" ry="4.4" fill={dark} opacity=".32" />
              <ellipse cx={65 + 96 * k} cy="87.2" rx="4" ry="1.8" fill={light} opacity=".45" />
              <ellipse cx={110 + 96 * k} cy="58" rx="5" ry="2.4" fill={light} opacity=".3" />
            </g>
          ))}
        </g>
        <ellipse cx="110" cy="81" rx="100" ry="24" fill="none" stroke="#0b1040" strokeWidth="5" opacity=".18" transform="rotate(-14 110 75)" />
        <circle cx="110" cy="75" r="48" fill={u("dots")} />
        <circle cx="110" cy="75" r="48" fill={u("shade")} />
        <ellipse cx="91" cy="55" rx="16" ry="10" fill={u("hl")} transform="rotate(-32 91 55)" />
      </g>
      <circle cx="110" cy="75" r="47.4" fill="none" stroke={light} strokeWidth="1.1" opacity=".45" />

      <g transform="rotate(-14 110 75)" clipPath={`url(#${g("front")})`}>
        {rings(true)}
        <g fill="#fff">
          {ringSparks.map(([x, y], k) => (
            <circle key={k} className="twinkle" cx={x} cy={y} r="1.3" style={{ animationDelay: `${k * 0.7}s` }} />
          ))}
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ BULAN */
export function Moon({ uid, className = "", style }: P) {
  const g = (n: string) => `mn-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const craters: [number, number, number][] = [
    [34, 38, 8], [63, 63, 10.5], [66, 29, 4.6], [36, 70, 5], [79, 46, 3.2], [23, 55, 3],
  ];
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} style={style}>
      <defs>
        <radialGradient id={g("ball")} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#e4e6f4" />
          <stop offset="1" stopColor="#a3a9cf" />
        </radialGradient>
        <radialGradient id={g("shade")} cx=".3" cy=".25" r="1">
          <stop offset="0" stopColor="#2a2f6e" stopOpacity="0" />
          <stop offset=".52" stopColor="#2a2f6e" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2f6e" stopOpacity=".55" />
        </radialGradient>
        <radialGradient id={g("halo")} cx=".5" cy=".5" r=".5">
          <stop offset=".86" stopColor="#ffffff" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <Stipple id={g("dots")} color="#5d6694" opacity={0.14} size={4} />
        <clipPath id={g("clip")}><circle cx="50" cy="50" r="46" /></clipPath>
      </defs>
      <circle cx="50" cy="50" r="50" fill={u("halo")} />
      <circle cx="50" cy="50" r="46" fill={u("ball")} />
      <g clipPath={`url(#${g("clip")})`}>
        <path d="M20 40 C24 29 39 27 46 35 C53 43 45 52 34 52 C25 52 18 48 20 40 Z" fill="#c3c8e2" opacity=".65" />
        <path d="M55 57 C61 49 76 51 78.5 61 C81 72 70 79 61.5 74.5 C55 71 51 64 55 57 Z" fill="#c3c8e2" opacity=".6" />
        <path d="M58 21 C62 16.5 72 18.5 72 25 C72 31 63 32 60 29 Z" fill="#c3c8e2" opacity=".5" />
        {craters.map(([cx, cy, r]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={r} fill="#aeb4d6" />
            <circle cx={cx + r * 0.16} cy={cy + r * 0.16} r={r * 0.8} fill="#cdd1e8" />
            <path
              d={`M${cx + r * 0.95} ${cy + r * 0.3} A${r} ${r} 0 0 1 ${cx + r * 0.3} ${cy + r * 0.95}`}
              stroke="#fff" strokeWidth={Math.max(0.8, r * 0.16)} strokeLinecap="round" fill="none" opacity=".7"
            />
          </g>
        ))}
        <circle cx="50" cy="50" r="46" fill={u("dots")} />
        <circle cx="50" cy="50" r="46" fill={u("shade")} />
      </g>
      <path d="M17 34 A36 36 0 0 1 40 10" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ SATELIT */
export function Satellite({ uid, className = "", style }: P) {
  const g = (n: string) => `st-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const panel = (x: number) => (
    <g>
      <rect x={x} y="21" width="52" height="38" rx="2.5" fill={u("silver")} />
      <rect x={x + 2} y="23" width="48" height="34" rx="1.5" fill={u("panel")} />
      <path
        d={[1, 2, 3, 4, 5, 6, 7].map((k) => `M${x + 2 + k * 6} 23 V57`).join(" ") + " " + [1, 2, 3].map((k) => `M${x + 2} ${23 + k * 8.5} H${x + 50}`).join(" ")}
        stroke="#8fb0ff" strokeWidth=".6" opacity=".55"
      />
      <rect x={x + 2} y="23" width="48" height="34" rx="1.5" fill={u("sheen")} />
    </g>
  );
  return (
    <svg viewBox="0 0 170 80" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("panel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a7cf0" />
          <stop offset=".5" stopColor="#1f3fa8" />
          <stop offset="1" stopColor="#142a75" />
        </linearGradient>
        <linearGradient id={g("sheen")} x1="0" y1="0" x2="1" y2="1">
          <stop offset=".25" stopColor="#fff" stopOpacity="0" />
          <stop offset=".42" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".35" stopColor="#f2b200" />
          <stop offset=".72" stopColor="#c98a00" />
          <stop offset="1" stopColor="#8a5a00" />
        </linearGradient>
        <linearGradient id={g("silver")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f6fd" />
          <stop offset="1" stopColor="#8a93b8" />
        </linearGradient>
      </defs>
      <path d="M55 40 H71 M99 40 H115" stroke={u("silver")} strokeWidth="3.2" />
      <circle cx="56" cy="40" r="2.4" fill="#b3bcdd" />
      <circle cx="114" cy="40" r="2.4" fill="#b3bcdd" />
      {panel(4)}
      {panel(114)}
      <rect x="70" y="22" width="30" height="36" rx="5" fill={u("gold")} />
      <path d="M73 31 L79 27.5 L84.5 33 L90.5 28.5 L97 31.5" stroke="#fff6d6" strokeWidth=".9" fill="none" opacity=".75" strokeLinejoin="round" />
      <path d="M72.5 45 L78.5 48.5 L85 43.5 L92 47.5 L98 44.5" stroke="#8a5a00" strokeWidth=".9" fill="none" opacity=".5" strokeLinejoin="round" />
      <path d="M92 22.5 H95 Q100 22.5 100 27.5 V52.5 Q100 57.5 95 57.5 H92 Z" fill="#8a5a00" opacity=".25" />
      <rect x="70" y="19.5" width="30" height="5" rx="2" fill={u("silver")} />
      <path d="M85 20 V12.5" stroke="#9aa3c8" strokeWidth="2.4" />
      <path d="M72 11.5 Q85 -0.5 98 11.5 Q85 15.5 72 11.5 Z" fill={u("silver")} />
      <path d="M75 10.5 Q85 2.5 95 10.5" stroke="#fff" strokeWidth=".9" fill="none" opacity=".8" />
      <path d="M85 11.5 V5.5" stroke="#9aa3c8" strokeWidth="1.2" />
      <circle cx="85" cy="5" r="1.7" fill="#ffc93c" />
      <rect x="79.5" y="58" width="11" height="5.5" rx="1.6" fill="#2a2f5e" />
      <circle cx="85" cy="68" r="6" fill="#ff5a4e" opacity=".22" />
      <circle className="ufo-light" cx="85" cy="68" r="2.8" fill="#ff5a4e" />
    </svg>
  );
}

/* ------------------------------------------------------------------ KOMET */
export function Comet({ uid, className = "", style }: P) {
  const g = (n: string) => `cm-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  return (
    <svg viewBox="0 0 220 40" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("dust")} x1="1" x2="0">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".3" stopColor="#ffd96b" stopOpacity=".65" />
          <stop offset=".7" stopColor="#ff8a6b" stopOpacity=".22" />
          <stop offset="1" stopColor="#ff8a6b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g("core")} x1="1" x2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#fff1b8" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff1b8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g("ion")} x1="1" x2="0">
          <stop offset="0" stopColor="#cfeaff" stopOpacity=".9" />
          <stop offset="1" stopColor="#7fb2ff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={g("glow")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff1b8" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffd96b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("nuc")} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffe89a" />
        </radialGradient>
      </defs>
      <path d="M200 20 C150 12 80 6 6 4 C40 16 40 26 6 36 C80 34 150 28 200 20 Z" fill={u("dust")} />
      <path d="M200 20 C160 16 110 13 50 13.5 C78 18 78 22 50 26.5 C110 27 160 24 200 20 Z" fill={u("core")} />
      <path d="M196 19 L24 9 M196 21 L44 25 M196 20 L70 18" stroke={u("ion")} strokeWidth=".9" strokeLinecap="round" />
      <g fill="#fff6d6">
        <circle cx="150" cy="14.5" r="1" opacity=".8" />
        <circle cx="122" cy="26" r=".8" opacity=".7" />
        <circle cx="92" cy="10.5" r=".7" opacity=".6" />
        <circle cx="70" cy="30" r=".6" opacity=".5" />
      </g>
      <circle cx="200" cy="20" r="18" fill={u("glow")} />
      <circle cx="200" cy="20" r="8.5" fill={u("nuc")} />
      <circle cx="198" cy="18" r="2.6" fill="#fff" />
    </svg>
  );
}

export function Sparkle({ className = "", style, color = "currentColor" }: { className?: string; style?: React.CSSProperties; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} style={style}>
      <path d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z" fill={color} />
      <circle cx="12" cy="12" r="2.2" fill="#fff" opacity=".7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ PIALA */
export function Trophy({ uid, className = "", style }: P) {
  const g = (n: string) => `tr-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  return (
    <svg viewBox="0 0 120 140" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("gold")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".3" stopColor="#ffd96b" />
          <stop offset=".6" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#b8780a" />
        </linearGradient>
        <linearGradient id={g("base")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3b4596" />
          <stop offset="1" stopColor="#1a2160" />
        </linearGradient>
      </defs>
      <path d="M30 22 C10 22 8 52 34 58" stroke={u("gold")} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M90 22 C110 22 112 52 86 58" stroke={u("gold")} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M28 12 H92 V40 C92 62 78 76 60 76 C42 76 28 62 28 40 Z" fill={u("gold")} />
      <path d="M28 12 H92 V17 H28 Z" fill="#fff6d6" opacity=".55" />
      <path d="M52 76 H68 L70 96 H50 Z" fill="#e0a800" />
      <path d="M55 77 L54 95" stroke="#fff1b8" strokeWidth="1.4" opacity=".7" />
      <rect x="36" y="96" width="48" height="12" rx="4" fill={u("gold")} />
      <rect x="28" y="108" width="64" height="18" rx="5" fill={u("base")} />
      <rect x="44" y="113" width="32" height="7" rx="2" fill="#ffc93c" opacity=".85" />
      <path d={starPath(60, 39, 11)} fill="#fff6d6" />
      <path d={starPath(60, 39, 11)} fill="none" stroke="#c98a00" strokeWidth=".8" opacity=".5" />
      <path d="M36 18 C36 40 40 56 50 66" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".65" />
      <path d="M104 6 l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" className="twinkle" fill="#fff6d6" />
      <path d="M14 70 l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2Z" className="twinkle" fill="#fff6d6" style={{ animationDelay: "1.1s" }} />
    </svg>
  );
}

/* ------------------------------------------------------------------ BINTANG MAINAN (lambang sekolah, 3D mengkilap) */
export function ToyStar({ uid, className = "", style, color = "yellow" }: P & { color?: "yellow" | "red" | "blue" }) {
  const g = (n: string) => `ts-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const C = {
    yellow: ["#fff1b8", "#ffc83a", "#e09a00", "#b87400"],
    red: ["#ffb3ad", "#ef3b36", "#c4231f", "#8f1b1b"],
    blue: ["#cdeeff", "#48b9f2", "#1a6fd1", "#124f96"],
  }[color];
  const front = starPath(50, 50, 44, 21);
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("f")} x1=".2" y1="0" x2=".8" y2="1">
          <stop offset="0" stopColor={C[0]} />
          <stop offset=".45" stopColor={C[1]} />
          <stop offset="1" stopColor={C[2]} />
        </linearGradient>
        <radialGradient id={g("hl")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* sisi tebal (seperti mainan plastik) */}
      <path d={front} fill={C[3]} transform="translate(2.4 4)" />
      <path d={front} fill={u("f")} />
      <path d={starPath(50, 50, 30, 14)} fill="#fff" opacity=".16" />
      <ellipse cx="38" cy="30" rx="11" ry="6" fill={u("hl")} transform="rotate(-30 38 30)" />
      <path d="M50 10 L44.5 30" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ DERET AWAN (tepi bawah hero, penghubung ke seksi berikutnya) */
function bank(seed: number, base: number, minW: number, maxW: number) {
  let x = -40, d = `M-40 220 L-40 ${base}`;
  let s = seed;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  while (x < 1480) {
    const bw = minW + r() * (maxW - minW);
    const lift = (r() - 0.5) * 18;
    d += ` A${(bw * 0.56).toFixed(1)} ${(bw * 0.5).toFixed(1)} 0 0 1 ${(x + bw).toFixed(1)} ${(base + lift).toFixed(1)}`;
    x += bw;
  }
  return d + " L1480 220 Z";
}
export function CloudBank({ className = "", tone = ["#cfe8fb", "#e9f5ff", "#ffffff"] }: { className?: string; tone?: [string, string, string] }) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden className={className}>
      <path d={bank(7, 92, 110, 190)} fill={tone[0]} />
      <path d={bank(19, 128, 120, 220)} fill={tone[1]} />
      <path d={bank(31, 168, 140, 260)} fill={tone[2]} />
    </svg>
  );
}

/* ------------------------------------------------------------------ AWAN MAINAN (lepas, untuk dekorasi seksi) */
export function Cloud({ uid, className = "", style, variant = 0 }: P & { variant?: 0 | 1 | 2 }) {
  const g = (n: string) => `cl-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  const shapes = [
    "M30 86 C10 86 6 64 22 58 C20 40 42 30 56 42 C62 20 96 16 106 40 C120 30 144 40 140 60 C158 62 160 86 140 86 Z",
    "M24 84 C6 84 6 62 24 60 C26 44 46 40 56 50 C66 30 96 32 100 52 C112 44 132 52 128 68 C146 68 148 84 132 84 Z",
    "M36 88 C14 88 12 66 30 62 C28 46 48 38 60 48 C70 26 104 26 112 48 C130 40 150 56 142 72 C158 76 154 88 140 88 Z",
  ];
  const d = shapes[variant];
  return (
    <svg viewBox="0 0 166 100" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("f")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset=".55" stopColor="#ffffff" />
          <stop offset=".82" stopColor="#e3f0fb" />
          <stop offset="1" stopColor="#bcd8ef" />
        </linearGradient>
        <radialGradient id={g("hl")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff8e2" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff8e2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={d} fill={u("f")} />
      <ellipse cx="84" cy="38" rx="22" ry="14" fill={u("hl")} />
    </svg>
  );
}

/* ------------------------------------------------------------------ API ROKET (lepas, dipasang di bawah gambar roket mainan) */
export function RocketFlame({ uid, className = "", style }: P) {
  const g = (n: string) => `rf-${n}-${uid}`;
  const u = (n: string) => `url(#${g(n)})`;
  return (
    <svg viewBox="22 146 56 66" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id={g("fo")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".22" stopColor="#ffb347" />
          <stop offset=".6" stopColor="#ff6a3d" stopOpacity=".85" />
          <stop offset="1" stopColor="#ff3d3d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g("fm")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".4" stopColor="#ffe58a" />
          <stop offset="1" stopColor="#ff9a3d" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={g("glow")} cx=".5" cy=".35" r=".6">
          <stop offset="0" stopColor="#ffd27a" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="170" rx="26" ry="30" fill={u("glow")} />
      <g className="rk-flame" style={{ transformOrigin: "50px 148px" }}>
        <path d="M34 146 C34 168 44 190 50 210 C56 190 66 168 66 146 Z" fill={u("fo")} />
        <path d="M40 146 C40 162 46 180 50 194 C54 180 60 162 60 146 Z" fill={u("fm")} />
        <path d="M45 146 C45 156 48 166 50 174 C52 166 55 156 55 146 Z" fill="#fff" opacity=".9" />
      </g>
      <g fill="#ffd96b">
        <circle className="rk-spark" cx="43" cy="178" r="1.3" />
        <circle className="rk-spark" cx="57" cy="184" r="1" style={{ animationDelay: ".3s" }} />
        <circle className="rk-spark" cx="50" cy="194" r="1.1" style={{ animationDelay: ".6s" }} />
      </g>
    </svg>
  );
}
