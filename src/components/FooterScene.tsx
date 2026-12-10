"use client";

import { useEffect, useRef, useState } from "react";
import { Sprite } from "./space/Sprite";
import { Toy } from "./space/Toy";
import { hitsBirds, predictBird } from "@/lib/birds";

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
  // komposisi tenang (acuan inspirasi: pemandangan luas, sedikit benda, kekayaan dari tekstur & cahaya):
  // sisi kiri lapang, satu rumpun pohon di kanan dekat matahari, roket + bunga sebagai titik fokus
  { name: "m-trees-far", x: 1010, behind: 1, sink: 5, w: "w-7 sm:w-8 lg:w-10", sizes: "40px", mob: true },
  { name: "m-bush", x: 1258, behind: 2, sink: 9, w: "w-7 sm:w-9 lg:w-12", sizes: "48px" },
  { name: "m-grove", x: 1348, behind: 2, sink: 14, w: "w-16 sm:w-24 lg:w-28", sizes: "112px", flip: true, mob: true },
  { name: "m-flowers", x: 478, behind: 4, sink: 8, w: "w-9 sm:w-12 lg:w-14", sizes: "56px", mob: true },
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

/*
  Tekstur halus per lapis bukit (acuan inspirasi padang bunga & lembah berkabut): helai rumput dan bunga mungil
  digambar SEKALI di kanvas (digambar ulang hanya saat ukuran berubah), di depan lapis bukitnya sendiri dan di belakang
  lapis berikutnya. Makin dekat makin besar & rapat (perspektif), bunga bergerombol seperti di alam, ujung rumput di
  punggung bukit membentuk siluet halus yang tertimpa cahaya senja. Acak tetap (berbiji) supaya tidak berubah tiap muat.
*/
const TEX: Record<number, { blades: number; len: number; a: number; flowers: number; fr: number; fringe: number }> = {
  1: { blades: 0.010, len: 2.2, a: 0.22, flowers: 40, fr: 0.9, fringe: 0.5 },
  2: { blades: 0.014, len: 3.2, a: 0.26, flowers: 50, fr: 1.3, fringe: 0.7 },
  3: { blades: 0.018, len: 4.4, a: 0.3, flowers: 60, fr: 1.8, fringe: 0.9 },
  4: { blades: 0.022, len: 6, a: 0.34, flowers: 42, fr: 2.5, fringe: 1.1 },
};
function Texture({ i }: { i: number }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const t = TEX[i];
    const draw = () => {
      const W = c.clientWidth;
      const H = c.clientHeight;
      if (!W || !H) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      let seed = 1234 + i * 977;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const sx = W / 1440;
      const sy = H / 360;
      const k = Math.min(1.15, Math.max(0.6, sy * 1.25)); // skala ukuran helai/bunga mengikuti tinggi padang
      const top = (x: number) => ridgeY(i, x / sx) * sy;
      const bot = (x: number) => (i < 4 ? ridgeY(i + 1, x / sx) * sy : H);
      // helai rumput di sepanjang pita lapis yang terlihat
      const area = W * Math.max(8, (bot(W / 2) - top(W / 2)) * 1.1);
      const n = Math.round(area * t.blades);
      ctx.lineCap = "round";
      for (let j = 0; j < n; j++) {
        const x = rnd() * W;
        const y0 = top(x);
        const y = y0 + 1 + rnd() * Math.max(2, bot(x) - y0 + 4);
        const len = t.len * k * (0.6 + rnd() * 0.8);
        const lean = (rnd() - 0.45) * 0.7;
        const light = rnd() < 0.42;
        ctx.strokeStyle = light ? `rgba(255,236,170,${t.a * 0.8})` : `rgba(34,72,26,${t.a})`;
        ctx.lineWidth = (light ? 0.7 : 0.9) * Math.max(0.8, k);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + lean * len * 0.3, y - len * 0.6, x + lean * len, y - len);
        ctx.stroke();
      }
      // siluet ujung rumput di punggung bukit, tertimpa cahaya senja
      const m = Math.round(W * t.fringe * 0.55);
      for (let j = 0; j < m; j++) {
        const x = rnd() * W;
        const y = top(x) + 1.5;
        const len = t.len * k * (0.5 + rnd() * 0.7);
        const lean = (rnd() - 0.4) * 0.8;
        ctx.strokeStyle = rnd() < 0.6 ? `rgba(255,230,160,${t.a * 0.9})` : `rgba(60,100,40,${t.a * 0.8})`;
        ctx.lineWidth = 0.8 * Math.max(0.8, k);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + lean * len, y - len);
        ctx.stroke();
      }
      // bunga mungil bergerombol (putih, merah muda, kuning)
      const groups = 5 + Math.round(rnd() * 4);
      const per = Math.round((t.flowers * Math.max(0.45, sx)) / groups);
      for (let g = 0; g < groups; g++) {
        const cx = rnd() * W;
        const spread = (26 + rnd() * 50) * Math.max(0.5, sx); // gerombol rapat, tidak bertabur rata
        for (let j = 0; j < per; j++) {
          const x = cx + (rnd() + rnd() + rnd() - 1.5) * spread;
          if (x < 0 || x > W) continue;
          const y0 = top(x);
          const y = y0 + 2 + rnd() * Math.max(2, bot(x) - y0 + 2);
          const r = t.fr * k * (0.7 + rnd() * 0.6);
          const pick = rnd();
          ctx.globalAlpha = 0.75 + rnd() * 0.25;
          ctx.fillStyle = pick < 0.6 ? "#fffaf0" : pick < 0.85 ? "#f7b9c9" : "#ffd66b";
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
          if (r > 1.6 && pick < 0.85) {
            ctx.fillStyle = "#ffc93c";
            ctx.beginPath();
            ctx.arc(x, y, r * 0.38, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(c);
    return () => ro.disconnect();
  }, [i]);
  return <canvas ref={cv} className="absolute inset-0 size-full" />;
}

/** kabut tipis yang mengendap di lembah antara dua punggung bukit (acuan: lembah berkabut), hanyut sangat pelan */
function Mist({ i, o }: { i: number; o: number }) {
  const y = (ridgeY(i, 520) + ridgeY(i, 1100)) / 2;
  // gradasi radial (tanpa filter blur: lebih ringan dan bebas artefak di GPU lemah)
  const puff = "bg-[radial-gradient(closest-side,rgb(255_255_255/0.85),rgb(255_255_255/0.35)_55%,transparent)]";
  return (
    <div className="absolute inset-x-0" style={{ bottom: `${(((360 - y - 22) / 360) * 100).toFixed(1)}%`, height: "18%", opacity: o }}>
      <div className={`wisp absolute -left-[12%] top-0 h-full w-[70%] ${puff}`} style={{ "--dur": "120s" } as React.CSSProperties} />
      <div className={`wisp absolute left-[38%] top-[15%] h-[85%] w-[78%] ${puff}`} style={{ "--dur": "150s", animationDelay: "-60s" } as React.CSSProperties} />
    </div>
  );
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

export function FooterScene({ children }: { children?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pad = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const smoke = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);

  // tekstur tepi rumput baru dimuat saat footer sudah dekat (hemat data di awal halaman)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // roket meluncur sekali: ±1,5 dtk setelah sebagian besar padang terlihat (batal bila keburu digulir pergi)
  useEffect(() => {
    const el = pad.current;
    const scene = ref.current;
    const body = fly.current;
    const cv = smoke.current;
    if (!el || !scene || !body || !cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    let raf = 0;
    let tries = 0;
    const IGNITE = 450; // ms getar sebelum lepas landas
    const FLIGHT = 1700; // ms terbang sampai keluar layar

    const launch = () => {
      const footer = scene.closest("footer");
      const ctx = cv.getContext("2d");
      if (!footer || !ctx) return;
      const fr = footer.getBoundingClientRect();
      const sr = scene.getBoundingClientRect();
      const br = body.getBoundingClientRect();
      // kanvas: selebar padang, dari atas footer sampai dasar padang
      const W = sr.width;
      const H = sr.bottom - fr.top;
      // titik awal (pusat roket) dalam koordinat kanvas
      const x0 = br.left + br.width / 2 - sr.left;
      const y0 = br.top + br.height / 2 - (sr.bottom - H);
      const size = br.height;
      // lintasan kurva Bezier: naik tegak dulu, lalu berbelok ke kanan atas dan keluar dari tepi kanan
      const rise = Math.max(size * 3, Math.min(y0 - size * 1.5, window.innerHeight * 0.5, 520));
      const ex = W + size * 1.6;
      const ey = y0 - rise;
      const P = [
        [x0, y0],
        [x0, y0 - rise * 0.62],
        [x0 + (ex - x0) * 0.22, ey + rise * 0.12],
        [ex, ey],
      ];
      const bez = (k: number, i: 0 | 1) => {
        const u = 1 - k;
        return u * u * u * P[0][i] + 3 * u * u * k * P[1][i] + 3 * u * k * k * P[2][i] + k * k * k * P[3][i];
      };
      // Jangan menabrak kawanan burung (.glide): prediksi posisinya selama getar + terbang; bila lintasan
      // (atau jejak asapnya) akan mengenai burung, tunda 0,3 dtk lalu cek lagi. Batas 45 dtk = satu putaran penuh
      // kawanan (44 dtk), jadi praktis roket selalu menunggu sampai burung lewat; di HP burung lambat, tunggu bisa ±15 dtk.
      const top = sr.bottom - H;
      const samples = [];
      for (let i = 0; i <= 40; i++) {
        const ms = (i / 40) * (IGNITE + FLIGHT);
        const k = Math.pow(Math.max(0, ms - IGNITE) / FLIGHT, 1.6);
        samples.push({ s: ms / 1000, x: sr.left + bez(k, 0), y: top + bez(k, 1) });
      }
      const flock = [...scene.querySelectorAll(".glide")].map(predictBird);
      if (tries++ < 150 && hitsBirds(flock, samples, size * 0.6 + 28)) {
        t = setTimeout(launch, 300);
        return;
      }

      el.dataset.launch = "go"; // CSS: getar 0,45 dtk, api menyala, kepulan asap di landasan
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      cv.style.height = `${H}px`;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // gambar sebutir asap dibuat sekali (gradasi lembut), lalu tinggal ditempel & diskalakan tiap frame: ringan di HP
      const puffSprite = (c0: string, c1: string) => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g2 = c.getContext("2d");
        if (g2) {
          const g = g2.createRadialGradient(22, 21, 3, 32, 32, 32);
          g.addColorStop(0, c0);
          g.addColorStop(0.7, c1);
          g.addColorStop(1, "rgba(255,240,220,0)");
          g2.fillStyle = g;
          g2.fillRect(0, 0, 64, 64);
        }
        return c;
      };
      const puffWhite = puffSprite("#ffffff", "#fff8ee");
      const puffWarm = puffSprite("#ffe2a8", "#ffc27a");
      const dbez = (k: number, i: 0 | 1) => {
        const u = 1 - k;
        return 3 * u * u * (P[1][i] - P[0][i]) + 6 * u * k * (P[2][i] - P[1][i]) + 3 * k * k * (P[3][i] - P[2][i]);
      };

      type Puff = { x: number; y: number; vx: number; vy: number; r: number; life: number; age: number };
      let puffs: Puff[] = [];
      let start = 0;
      let last = 0;
      let tail: [number, number] | null = null;
      const frame = (now: number) => {
        if (!start) start = last = now;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const p = (now - start - IGNITE) / FLIGHT;
        if (p >= 0 && p <= 1) {
          // percepatan seperti roket sungguhan: pelan saat lepas landas, makin cepat
          const k = Math.pow(p, 1.6);
          const x = bez(k, 0);
          const y = bez(k, 1);
          const ang = Math.atan2(dbez(Math.max(k, 0.001), 1), dbez(Math.max(k, 0.001), 0));
          body.style.transform = `translate(${(x - x0).toFixed(1)}px, ${(y - y0).toFixed(1)}px) rotate(${(ang + Math.PI / 2).toFixed(3)}rad)`;
          // asap dari ekor roket (arah berlawanan dengan arah terbang), seperti roket di hero. Saat roket melaju
          // cepat, asap juga dikeluarkan di titik-titik antara posisi lama dan baru supaya jejaknya menyambung.
          const back = ang + Math.PI;
          const tx = x + Math.cos(back) * size * 0.5;
          const ty = y + Math.sin(back) * size * 0.5;
          const [px, py] = tail ?? [tx, ty];
          const steps = Math.min(8, Math.max(1, Math.ceil(Math.hypot(tx - px, ty - py) / (size * 0.22))));
          for (let i = 1; i <= steps; i++) {
            const f = i / steps;
            const sp = size * (0.25 + Math.random() * 0.6);
            const a = back + (Math.random() - 0.5) * 0.9;
            puffs.push({
              x: px + (tx - px) * f, y: py + (ty - py) * f,
              vx: Math.cos(a) * sp, vy: Math.sin(a) * sp + 6,
              r: size * (0.12 + Math.random() * 0.1), life: 1.2 + Math.random() * 1.0, age: (1 - f) * dt,
            });
          }
          tail = [tx, ty];
        } else if (p > 1) {
          body.style.opacity = "0";
        }
        ctx.clearRect(0, 0, W, H);
        puffs = puffs.filter((q) => (q.age += dt) < q.life);
        for (const q of puffs) {
          const k = q.age / q.life;
          const x = q.x + q.vx * q.age;
          const y = q.y + q.vy * q.age;
          const r = q.r + Math.sqrt(k) * size * 0.55; // cepat mengembang di awal, lalu melambat
          const a = 0.85 * (1 - k) * (1 - k * 0.6);
          // baru keluar: hangat terkena api, lalu cepat menjadi putih krem (dua gambar asap yang dibuat sekali)
          const warm = Math.max(0, 1 - k / 0.12);
          ctx.globalAlpha = a * (1 - warm);
          ctx.drawImage(puffWhite, x - r, y - r, r * 2, r * 2);
          if (warm > 0) {
            ctx.globalAlpha = a * warm;
            ctx.drawImage(puffWarm, x - r, y - r, r * 2, r * 2);
          }
        }
        ctx.globalAlpha = 1;
        if (p <= 1 || puffs.length) raf = requestAnimationFrame(frame);
        else cv.style.height = "0px"; // selesai: kanvas dikosongkan
      };
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          t ??= setTimeout(() => {
            io.disconnect();
            launch();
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
      cancelAnimationFrame(raf);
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
    <>
    <div ref={ref} aria-hidden className="sun-scene pointer-events-none relative -mt-10 h-[200px] sm:-mt-24 sm:h-[250px] lg:-mt-[6rem] lg:h-[290px] min-[1360px]:-mt-[9.5rem]" style={{ "--sx": "62%" } as React.CSSProperties}>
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
      <Mist i={1} o={0.55} />
      <Props behind={1} />
      <Hill i={1} />
      <Texture i={1} />
      <Mist i={2} o={0.3} />
      <Props behind={2} />
      <Hill i={2} />
      <Texture i={2} />
      <Props behind={3} />
      {/* jejak asap roket (kanvas setinggi footer, digambar hanya selama peluncuran); di depan bukit belakang, di belakang roket */}
      <canvas ref={smoke} className="absolute bottom-0 left-0 h-0 w-full" />
      {/* roket mainan di padang: satu benda "ajaib", pangkalnya tersembunyi di balik bukit seperti properti lain.
          ±1,5 dtk setelah padang terlihat, roket bergetar, menyala, lalu melesat di lintasan kurva (naik tegak, lalu
          berbelok ke kanan) keluar layar dan tidak kembali, meninggalkan jejak asap. Sekali per kunjungan; tanpa gerak
          bila "kurangi gerakan". */}
      <div
        ref={pad}
        className="absolute left-[28%] w-8 -translate-x-1/2 [filter:saturate(.88)_contrast(.92)_sepia(.08)] sm:w-10 lg:w-12"
        style={{ bottom: `${(((360 - ridgeY(3, 403) - 7) / 360) * 100).toFixed(2)}%` }}
      >
        {/* kepulan asap di landasan (tersembunyi sebagian di balik bukit) */}
        <span className="absolute bottom-0 left-1/2 size-0">
          <i className="lf-puff" style={{ "--px": "-150%", "--d": "0.05s" } as React.CSSProperties} />
          <i className="lf-puff" style={{ "--px": "0%", "--d": "0.15s" } as React.CSSProperties} />
          <i className="lf-puff" style={{ "--px": "150%", "--d": "0.1s" } as React.CSSProperties} />
        </span>
        {/* badan roket: posisi & arah diatur JS per frame (arah selalu mengikuti lintasan) */}
        <div ref={fly}>
          <div className="lf-r relative">
            {/* api: pembungkus mengatur muncul (opacity), sprite di dalamnya berkedip per frame */}
            <span className="lf-flame absolute left-1/2 top-[90%] w-[46%] -translate-x-1/2 opacity-0">
              <Sprite src="/sprites/rocket-flame.webp" frames={6} w={171} h={220} fps={14} className="w-full" />
            </span>
            <Toy name="rocket-hero" sizes="48px" className="relative h-auto w-full drop-shadow-[0_0_10px_rgb(255_226_150/0.5)]" />
          </div>
        </div>
      </div>
      <Hill i={3} />
      <Texture i={3} />
      <Props behind={4} />
      <Hill i={4} />
      <Texture i={4} />
      {/* sepasang kupu-kupu (t22) mengepak di atas hamparan bunga dekat roket: mulai saling berhadapan lalu berkelana dengan
          tempo berbeda (tidak serempak seperti robot); disembunyikan saat "kurangi gerakan" */}
      <div className="flutter absolute bottom-[30%] left-[32%]" style={{ "--dur": "16s" } as React.CSSProperties}>
        <div className="flutter-bob">
          <Sprite src="/sprites/butterfly.webp" frames={6} w={90} h={120} fps={12} className="w-4 sm:w-5 lg:w-6" />
        </div>
      </div>
      <div className="flutter flutter-b absolute bottom-[23%] left-[41%]" style={{ "--dur": "19s" } as React.CSSProperties}>
        <div className="flutter-bob" style={{ animationDelay: "-0.4s" }}>
          <Sprite src="/sprites/butterfly.webp" frames={6} w={90} h={120} fps={10} className="w-3.5 sm:w-4 lg:w-5" />
        </div>
      </div>
      {/* cahaya hangat menyapu padang dari arah matahari */}
      <div className="absolute inset-0 mix-blend-soft-light" style={{ background: "radial-gradient(60% 90% at var(--sx) 30%, rgb(255 214 140 / 0.9), transparent 70%)" }} />

    </div>

    {/* Tanah terdepan: sambungan bukit paling depan (bukan bilah polos), bertekstur rumput, tempat teks hak cipta.
        Tepi rumput (t21) tumbuh dari garis tanah: tinggi & rimbun di kiri-kanan, lebih rendah di tengah (lapangan kecil
        untuk teks), tiap bagian memakai potongan pita yang berbeda supaya tidak terlihat seragam. */}
    <div className="relative bg-[linear-gradient(180deg,#456e2b_0%,#3a682b_30%,#31602a_60%,#2a5423_100%)] text-white">
      <GroundTexture />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full">
        <div
          className="absolute -bottom-2.5 left-0 h-12 w-[46%] bg-repeat-x [background-size:auto_100%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,#000_70%,transparent),linear-gradient(to_bottom,#000_72%,transparent)] sm:h-[3.75rem] lg:h-[4.75rem]"
          style={near ? { backgroundImage: "url(/textures/meadow-edge.webp)", backgroundPosition: "0 100%" } : undefined}
        />
        <div
          className="absolute -bottom-2 left-1/2 h-6 w-[52%] -translate-x-1/2 bg-repeat-x opacity-90 [background-size:auto_100%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_22%,#000_78%,transparent),linear-gradient(to_bottom,#000_72%,transparent)] sm:h-7 lg:h-8"
          style={near ? { backgroundImage: "url(/textures/meadow-edge.webp)", backgroundPosition: "-37% 100%" } : undefined}
        />
        <div
          className="absolute -bottom-2.5 right-0 h-[3.25rem] w-[48%] -scale-x-100 bg-repeat-x [background-size:auto_100%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,#000_70%,transparent),linear-gradient(to_bottom,#000_72%,transparent)] sm:h-[4.25rem] lg:h-[5.25rem]"
          style={near ? { backgroundImage: "url(/textures/meadow-edge.webp)", backgroundPosition: "-61% 100%" } : undefined}
        />
      </div>
      {/* latar depan: bunga liar besar yang buram (t20) di pojok, pangkalnya terpotong tepi bawah halaman supaya
          tidak terlihat melayang (seperti bunga yang dekat sekali dengan kamera). Ponsel: tidak dipakai, ruangnya untuk teks. */}
      <div aria-hidden className="pointer-events-none absolute -bottom-8 -left-[4%] hidden w-40 blur-[1.5px] sm:block lg:-bottom-10 lg:w-56">
        <Toy name="fg-cosmos" sizes="224px" className="h-auto w-full" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-7 left-[7%] hidden w-36 blur-[1.2px] sm:block lg:-bottom-9 lg:w-48">
        <Toy name="fg-daisies" sizes="192px" className="h-auto w-full" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-8 -right-[3%] hidden w-32 blur-[1.5px] sm:block lg:-bottom-10 lg:w-48">
        <Toy name="fg-foxtail" sizes="192px" className="h-auto w-full" />
      </div>
      {/* rumpun rumput besar yang tajam mengapit teks hak cipta (layar sm ke atas, teks di tengah) */}
      <div aria-hidden className="pointer-events-none absolute -bottom-2 right-[calc(50%+12rem)] hidden w-20 sm:block lg:right-[calc(50%+12.5rem)] lg:w-24">
        <Toy name="m-grass" sizes="96px" className="h-auto w-full [filter:brightness(.86)_saturate(.9)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-1.5 right-[calc(50%+16.5rem)] hidden w-12 -scale-x-100 sm:block lg:right-[calc(50%+17.5rem)] lg:w-14">
        <Toy name="m-grass" sizes="56px" className="h-auto w-full [filter:brightness(.82)_saturate(.88)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-2 left-[calc(50%+12rem)] hidden w-20 -scale-x-100 sm:block lg:left-[calc(50%+12.5rem)] lg:w-24">
        <Toy name="m-grass" sizes="96px" className="h-auto w-full [filter:brightness(.86)_saturate(.9)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-1.5 left-[calc(50%+16.5rem)] hidden w-12 sm:block lg:left-[calc(50%+17.5rem)] lg:w-14">
        <Toy name="m-grass" sizes="56px" className="h-auto w-full [filter:brightness(.82)_saturate(.88)]" />
      </div>
      {children}
    </div>
    </>
  );
}

/** tekstur tanah terdepan: helai rumput & sedikit bunga mungil, digambar sekali; lebih gelap di tengah (di belakang teks) */
function GroundTexture() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const draw = () => {
      const W = c.clientWidth;
      const H = c.clientHeight;
      if (!W || !H) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      let seed = 4242;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      // bayangan lembut di tengah supaya teks putih tetap jelas
      const g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W * 0.35, 220));
      g.addColorStop(0, "rgba(16,40,12,0.32)");
      g.addColorStop(1, "rgba(16,40,12,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.lineCap = "round";
      const n = Math.round(W * H * 0.02);
      for (let j = 0; j < n; j++) {
        const x = rnd() * W;
        const y = rnd() * (H + 6);
        const len = 5 + rnd() * 6;
        const lean = (rnd() - 0.45) * 0.8;
        const light = rnd() < 0.35;
        ctx.strokeStyle = light ? "rgba(255,236,170,0.13)" : "rgba(12,36,10,0.32)";
        ctx.lineWidth = light ? 0.8 : 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + lean * len * 0.3, y - len * 0.6, x + lean * len, y - len);
        ctx.stroke();
      }
      // bunga mungil jarang, menjauhi bagian tengah (tempat teks)
      const m = Math.round(W / 34);
      for (let j = 0; j < m; j++) {
        const x = rnd() * W;
        // jauhi teks: di layar lebar teks di tengah, di ponsel rata kiri
        if (W >= 640 ? Math.abs(x - W / 2) < Math.min(260, W * 0.36) : x < W * 0.72) continue;
        const y = 4 + rnd() * (H - 8);
        const pick = rnd();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = pick < 0.6 ? "#fffaf0" : pick < 0.85 ? "#f7b9c9" : "#ffd66b";
        ctx.beginPath();
        ctx.arc(x, y, 1.6 + rnd() * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);
  return <canvas ref={cv} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
