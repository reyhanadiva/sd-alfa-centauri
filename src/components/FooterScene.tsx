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
    rumput, sesuai tema mainan antariksa. Properti padang mainan (t16) diselipkan DI ANTARA lapis bukit (lihat PROPS).
  - Tekstur butiran halus di seluruh footer (globals: .grain) supaya gradasi terasa seperti foto/cetakan.
  Dekoratif (aria-hidden). Gerak dijeda saat tidak terlihat (OffscreenPause) dan diam saat "kurangi gerakan".
*/

// Punggung 5 lapis bukit (viewBox 1440x360, dari jauh ke dekat): titik awal + segmen kurva Bezier kubik.
type Seg = [number, number, number, number, number, number];
const RIDGES: { start: [number, number]; segs: Seg[] }[] = [
  { start: [0, 150], segs: [[170, 112, 330, 104, 520, 128], [720, 154, 880, 96, 1080, 92], [1250, 88, 1370, 112, 1440, 122]] },
  { start: [0, 190], segs: [[220, 150, 450, 142, 690, 172], [920, 202, 1140, 140, 1440, 158]] },
  { start: [0, 228], segs: [[280, 192, 540, 188, 800, 214], [1040, 238, 1250, 200, 1440, 206]] },
  { start: [0, 266], segs: [[250, 240, 500, 236, 760, 256], [1020, 276, 1250, 246, 1440, 250]] },
  { start: [0, 300], segs: [[300, 282, 620, 280, 900, 292], [1150, 302, 1320, 288, 1440, 290]] },
];
const ridgeLine = (i: number) => `M${RIDGES[i].start.join(" ")} ${RIDGES[i].segs.map((g) => `C ${g.slice(0, 2).join(" ")} ${g.slice(2, 4).join(" ")} ${g.slice(4).join(" ")}`).join(" ")}`;
const ridgeArea = (i: number) => `${ridgeLine(i)} V360 H0 Z`;

/** tinggi punggung bukit lapis i pada posisi x (dicari dengan bagi dua; x selalu naik sepanjang kurva) */
function ridgeY(i: number, x: number) {
  let [x0, y0] = RIDGES[i].start;
  for (const [c1x, c1y, c2x, c2y, x1, y1] of RIDGES[i].segs) {
    if (x <= x1) {
      const at = (t: number, a: number, b: number, c: number, d: number) => {
        const u = 1 - t;
        return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
      };
      let lo = 0, hi = 1;
      for (let k = 0; k < 24; k++) {
        const m = (lo + hi) / 2;
        if (at(m, x0, c1x, c2x, x1) < x) lo = m; else hi = m;
      }
      return at((lo + hi) / 2, y0, c1y, c2y, y1);
    }
    [x0, y0] = [x1, y1];
  }
  return y0;
}

/*
  Properti padang (aset mainan t16), dibuat MENYATU dengan bukit:
  - "behind": nomor lapis bukit (1-4, 0 = terjauh) yang menutupi pangkalnya. Kaki benda diletakkan sedikit DI BAWAH punggung
    bukit itu ("sink"), lalu bukit digambar di depannya, jadi benda terasa tumbuh dari balik bukit, bukan ditempel di atasnya.
  - Aset t18: matte seperti tanah liat, dengan cahaya keemasan di tepi (matahari dari belakang), sama dengan bukitnya.
    Yang jauh dipudarkan (perspektif udara).
  - Bergerombol seperti di alam: deretan pohon jauh, dua rumpun pohon dengan semak di kakinya, hamparan bunga & rumput.
  "mob": tampil juga di HP (selain itu hanya sm ke atas, supaya layar kecil tidak ramai).
*/
type Prop = { name: string; x: number; behind: number; sink: number; w: string; sizes: string; flip?: boolean; mob?: boolean };
const PROPS: Prop[] = [
  // deretan pohon jauh di punggung bukit kedua
  { name: "m-trees-far", x: 322, behind: 1, sink: 5, w: "w-8 sm:w-10 lg:w-12", sizes: "48px", mob: true },
  { name: "m-trees-far", x: 1026, behind: 1, sink: 5, w: "w-7 sm:w-8 lg:w-10", sizes: "40px", flip: true },
  // rumpun pohon kiri
  { name: "m-grove", x: 112, behind: 2, sink: 14, w: "w-14 sm:w-20 lg:w-24", sizes: "96px", mob: true },
  { name: "m-bush", x: 205, behind: 2, sink: 9, w: "w-9 sm:w-11 lg:w-14", sizes: "56px", mob: true },
  // rumpun pohon kanan
  { name: "m-tree", x: 1182, behind: 2, sink: 14, w: "w-6 sm:w-8 lg:w-10", sizes: "40px" },
  { name: "m-grove", x: 1252, behind: 2, sink: 14, w: "w-14 sm:w-20 lg:w-24", sizes: "96px", flip: true, mob: true },
  { name: "m-bush", x: 1334, behind: 2, sink: 9, w: "w-8 sm:w-10 lg:w-12", sizes: "48px" },
  // semak di lereng tengah
  { name: "m-bush", x: 962, behind: 3, sink: 9, w: "w-9 sm:w-11 lg:w-14", sizes: "56px", mob: true },
  // hamparan bunga & rumput di balik punggung bukit terdepan
  { name: "m-grass", x: 62, behind: 4, sink: 8, w: "w-7 sm:w-8 lg:w-10", sizes: "40px", mob: true },
  { name: "m-flowers", x: 492, behind: 4, sink: 8, w: "w-9 sm:w-12 lg:w-14", sizes: "56px", mob: true },
  { name: "m-grass", x: 548, behind: 4, sink: 7, w: "w-6 sm:w-7 lg:w-8", sizes: "32px" },
  { name: "m-flowers", x: 802, behind: 4, sink: 8, w: "w-8 sm:w-10 lg:w-11", sizes: "44px", flip: true },
  { name: "m-grass", x: 1148, behind: 4, sink: 7, w: "w-6 sm:w-7 lg:w-8", sizes: "32px", flip: true },
  { name: "m-flowers", x: 1186, behind: 4, sink: 8, w: "w-7 sm:w-8 lg:w-10", sizes: "40px" },
  { name: "m-grass", x: 1394, behind: 4, sink: 8, w: "w-7 sm:w-8 lg:w-9", sizes: "36px", mob: true },
];

// pewarnaan per kedalaman: aset t18 sudah matte & bercahaya senja, jadi cukup perspektif udara untuk yang jauh
const GRADE: Record<number, string> = {
  1: "opacity-75 [filter:saturate(.6)_brightness(1.12)_contrast(.85)_blur(.3px)]",
  2: "[filter:saturate(.95)]",
  3: "",
  4: "",
};

function Props({ behind }: { behind: number }) {
  return PROPS.filter((p) => p.behind === behind).map((p, i) => (
    <div
      key={i}
      className={`absolute -translate-x-1/2 ${p.w} ${p.mob ? "" : "hidden sm:block"} ${GRADE[behind]}`}
      style={{ left: `${((p.x / 1440) * 100).toFixed(2)}%`, bottom: `${(((360 - ridgeY(behind, p.x) - p.sink) / 360) * 100).toFixed(2)}%` }}
    >
      <Toy name={p.name as "bush"} sizes={p.sizes} className={`h-auto w-full ${p.flip ? "-scale-x-100" : ""}`} />
    </div>
  ));
}

/** satu lapis bukit sebagai SVG tersendiri, supaya properti bisa diselipkan di antara lapis */
function Hill({ i, children }: { i: number; children?: React.ReactNode }) {
  const d = ridgeArea(i);
  const grass = [0, 0, 0.28, 0.38, 0.5][i];
  const rim = [0, 0.8, 0.7, 0.6, 0.45][i];
  return (
    <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="absolute inset-0 size-full">
      {children}
      {i === 0 ? (
        <g filter="url(#fl-soft)"><path d={d} fill="url(#fl1)" opacity="0.95" /></g>
      ) : (
        <path d={d} fill={`url(#fl${i + 1})`} />
      )}
      {grass > 0 && <path d={d} fill="#000" filter="url(#fl-grass)" opacity={grass} />}
      {rim > 0 && <path d={ridgeLine(i)} fill="none" stroke="url(#fl-rimg)" strokeWidth={2.2 + Math.min(i, 3) * 0.2} opacity={rim} filter="url(#fl-rim)" />}
    </svg>
  );
}

export function FooterScene() {
  const ref = useRef<HTMLDivElement>(null);
  const pad = useRef<HTMLDivElement>(null);

  // roket meluncur sekali: ±1,5 dtk setelah sebagian besar padang terlihat (batal bila keburu digulir pergi)
  useEffect(() => {
    const el = pad.current;
    const scene = ref.current;
    if (!el || !scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          t ??= setTimeout(() => {
            el.dataset.launch = "go";
            io.disconnect();
          }, 1500);
        } else if (t) {
          clearTimeout(t);
          t = undefined;
        }
      },
      { threshold: 0.6 },
    );
    io.observe(scene);
    return () => {
      io.disconnect();
      if (t) clearTimeout(t);
    };
  }, []);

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

      {/* padang berbukit, 5 lapis (SVG terpisah per lapis); properti padang diselipkan di antaranya */}
      <Hill i={0}>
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
      </Hill>
      <Props behind={1} />
      <Hill i={1} />
      <Props behind={2} />
      <Hill i={2} />
      <Props behind={3} />
      {/* roket mainan di padang: satu benda "ajaib", pangkalnya tersembunyi di balik bukit seperti properti lain.
          ±1,5 dtk setelah padang terlihat, roket bergetar, menyala, lalu melesat melengkung ke kanan atas keluar
          layar dan tidak kembali (sekali per kunjungan; tanpa gerak bila "kurangi gerakan"). */}
      <div
        ref={pad}
        className="absolute left-[28%] w-7 -translate-x-1/2 [filter:saturate(.88)_contrast(.92)_sepia(.08)] sm:w-9 lg:w-10"
        style={{ bottom: `${(((360 - ridgeY(3, 403) - 7) / 360) * 100).toFixed(2)}%` }}
      >
        {/* kepulan asap di landasan (tersembunyi sebagian di balik bukit) */}
        <span className="absolute bottom-0 left-1/2 size-0">
          <i className="lf-puff" style={{ "--px": "-150%", "--d": "0.05s" } as React.CSSProperties} />
          <i className="lf-puff" style={{ "--px": "0%", "--d": "0.15s" } as React.CSSProperties} />
          <i className="lf-puff" style={{ "--px": "150%", "--d": "0.1s" } as React.CSSProperties} />
        </span>
        <div className="lf-x">
          <div className="lf-y">
            <div className="lf-r relative">
              {/* api: pembungkus mengatur muncul (opacity), sprite di dalamnya berkedip per frame */}
              <span className="lf-flame absolute left-1/2 top-[90%] w-[46%] -translate-x-1/2 opacity-0">
                <Sprite src="/sprites/rocket-flame.webp" frames={6} w={171} h={220} fps={14} className="w-full" />
              </span>
              <Toy name="rocket-hero" sizes="40px" className="relative h-auto w-full drop-shadow-[0_0_10px_rgb(255_226_150/0.5)]" />
            </div>
          </div>
        </div>
      </div>
      <Hill i={3} />
      <Props behind={4} />
      <Hill i={4} />

      {/* cahaya hangat menyapu padang dari arah matahari */}
      <div className="absolute inset-0 mix-blend-soft-light" style={{ background: "radial-gradient(60% 90% at var(--sx) 30%, rgb(255 214 140 / 0.9), transparent 70%)" }} />

    </div>
  );
}
