"use client";

import { useEffect, useRef } from "react";
import { Rocket } from "../space/Art";

/*
  Langit hero beranimasi (canvas) + roket yang meluncur. Terinspirasi lukisan hidup hero English Now,
  tapi bertema angkasa senja: nila di atas, ungu di bawah, cahaya jingga-merah muda di belakang foto siswa.

  Yang digambar di canvas:
   - langit + awan nebula + pita Bima Sakti (digambar sekali ke kanvas statis)
   - 220 bintang: sebagian berkedip, semua bergeser sangat pelan (tiga lapis kecepatan)
   - rasi Crux + bintang ganda Alfa Centauri yang berpendar (simbol nama sekolah), layar >= 640 px
   - butir cahaya hangat yang naik pelan di belakang foto siswa
   - bintang jatuh tiap 4-8 detik
   - asap roket: kepulan yang membesar dan memudar di jejak roket
  Roket sendiri elemen SVG (api berkedip lewat CSS) yang posisinya dihitung tiap frame di lengkung Bezier:
  muncul dari balik foto siswa (z di bawah foto), naik melengkung ke kiri atas, keluar layar. Siklus 14 detik.

  Hemat: berhenti saat hero di luar layar atau tab tersembunyi; tanpa gerak (reduce motion) cukup satu frame diam
  dengan roket "parkir" di langit kiri atas. Tanpa parallax kursor (diminta dikurangi).
*/

const CYCLE = 14; // detik per peluncuran
const FLIGHT = 6.2; // detik roket terlihat terbang
const FIRST = 1.4; // peluncuran pertama setelah halaman dibuka

type Star = { x: number; y: number; r: number; a: number; tw: number; ph: number; v: number };
type Mote = { x: number; y: number; r: number; v: number; ph: number; age: number; life: number };
type Puff = { x: number; y: number; vx: number; vy: number; r: number; life: number; age: number };
type Shoot = { x: number; y: number; vx: number; vy: number; age: number; life: number };

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Titik di kurva roket (0..1) dalam satuan lebar/tinggi kanvas. Lengkung: dari balik bahu siswa ke kiri atas (layar lebar).
function path(t: number, w: number, h: number, narrow: boolean) {
  // ponsel: teks ada di atas, jadi roket keluar ke kanan atas (tidak melintasi tulisan)
  const P0 = narrow ? [0.5 * w, 1.02 * h] : [0.66 * w, 1.04 * h];
  const P1 = narrow ? [0.62 * w, 0.5 * h] : [0.6 * w, 0.32 * h];
  const P2 = narrow ? [1.15 * w, 0.02 * h] : [0.3 * w, -0.22 * h];
  const u = 1 - t;
  const x = u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0];
  const y = u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1];
  const dx = 2 * u * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]);
  const dy = 2 * u * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]);
  return { x, y, ang: Math.atan2(dy, dx) };
}

export function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const rocket = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const canvas = cvs.current;
    const rk = rocket.current;
    if (!el || !canvas || !rk) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1;
    let stars: Star[] = [];
    const sky = document.createElement("canvas");
    let puffs: Puff[] = [];
    let shoots: Shoot[] = [];
    let nextShoot = 2.5;
    let raf = 0, last = 0, t0 = 0, visible = true, running = false;
    const rand = rng(7);

    const paintSky = () => {
      sky.width = Math.round(w * dpr);
      sky.height = Math.round(h * dpr);
      const g = sky.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const lin = g.createLinearGradient(0, 0, 0, h);
      lin.addColorStop(0, "#0b1040");
      lin.addColorStop(0.42, "#1e2370");
      lin.addColorStop(0.78, "#3a3596");
      lin.addColorStop(1, "#5a43b0");
      g.fillStyle = lin;
      g.fillRect(0, 0, w, h);
      // cahaya senja di belakang foto siswa (kanan bawah); kiri tetap gelap agar teks putih terbaca
      const glow = (x: number, y: number, r: number, c0: string, c1: string) => {
        const rg = g.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, c0);
        rg.addColorStop(1, c1);
        g.fillStyle = rg;
        g.fillRect(0, 0, w, h);
      };
      const narrow = w < 1024;
      glow(narrow ? w * 0.5 : w * 0.72, h * 1.02, Math.max(w, h) * 0.55, "rgba(255,168,140,0.85)", "rgba(255,168,140,0)");
      glow(narrow ? w * 0.5 : w * 0.7, h * 0.95, Math.max(w, h) * 0.38, "rgba(255,120,170,0.35)", "rgba(255,120,170,0)");
      // nebula
      glow(w * 0.18, h * 0.22, Math.max(w, h) * 0.32, "rgba(120,90,230,0.28)", "rgba(120,90,230,0)");
      glow(w * 0.48, h * 0.08, Math.max(w, h) * 0.25, "rgba(64,170,255,0.18)", "rgba(64,170,255,0)");
      glow(w * 0.92, h * 0.18, Math.max(w, h) * 0.28, "rgba(255,110,190,0.16)", "rgba(255,110,190,0)");
      // pita Bima Sakti: diagonal dari atas-tengah ke kanan, redup supaya teks kiri tetap terbaca
      g.save();
      g.translate(w * 0.62, h * 0.28);
      g.rotate(0.62);
      const L = Math.hypot(w, h);
      const band = g.createLinearGradient(0, -h * 0.16, 0, h * 0.16);
      band.addColorStop(0, "rgba(170,150,255,0)");
      band.addColorStop(0.5, "rgba(190,175,255,0.13)");
      band.addColorStop(1, "rgba(170,150,255,0)");
      g.fillStyle = band;
      g.fillRect(-L, -h * 0.16, L * 2, h * 0.32);
      for (let i = 0; i < 6; i++) {
        const bx = (rand() - 0.5) * L * 0.9, by = (rand() - 0.5) * h * 0.08, br = h * (0.08 + rand() * 0.1);
        const rg = g.createRadialGradient(bx, by, 0, bx, by, br);
        const c = ["255,170,220", "150,190,255", "200,170,255"][i % 3];
        rg.addColorStop(0, `rgba(${c},0.12)`);
        rg.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = rg;
        g.fillRect(bx - br, by - br, br * 2, br * 2);
      }
      for (let i = 0; i < 900; i++) {
        const gx = (rand() - 0.5) * L * 1.2;
        const gy = (rand() + rand() + rand() - 1.5) * h * 0.07;
        g.fillStyle = `rgba(255,255,255,${0.06 + rand() * 0.3})`;
        g.fillRect(gx, gy, rand() < 0.15 ? 1.2 : 0.7, rand() < 0.15 ? 1.2 : 0.7);
      }
      g.restore();
      // debu bintang halus
      for (let i = 0; i < 260; i++) {
        g.fillStyle = `rgba(255,255,255,${0.08 + rand() * 0.22})`;
        g.beginPath();
        g.arc(rand() * w, rand() * h * 0.85, rand() * 0.8 + 0.2, 0, Math.PI * 2);
        g.fill();
      }
    };

    const makeStars = () => {
      const n = Math.round(Math.min(220, (w * h) / 6000));
      stars = Array.from({ length: n }, () => ({
        x: rand() * w,
        y: rand() * h * 0.8,
        r: rand() < 0.12 ? 1.6 + rand() * 1.2 : 0.6 + rand() * 0.9,
        a: 0.4 + rand() * 0.6,
        tw: 0.6 + rand() * 2.2,
        ph: rand() * Math.PI * 2,
        v: 0,
      }));
      // tiga lapis kecepatan: bintang besar (dekat) bergeser lebih cepat
      for (const st of stars) st.v = st.r > 1.5 ? 4.5 : st.r > 1 ? 2.4 : 1.1;
      motes = Array.from({ length: Math.round(Math.min(30, w / 40)) }, () => newMote(true));
    };

    // butir cahaya hangat dari balik foto siswa
    let motes: Mote[] = [];
    const newMote = (anywhere = false): Mote => {
      const narrow = w < 1024;
      const cx = narrow ? w * 0.5 : w * 0.72;
      return {
        x: cx + (rand() - 0.5) * w * (narrow ? 0.9 : 0.5),
        y: anywhere ? h * (0.35 + rand() * 0.65) : h + 10,
        r: 0.8 + rand() * 1.6,
        v: 10 + rand() * 22,
        ph: rand() * Math.PI * 2,
        age: anywhere ? rand() * 6 : 0,
        life: 6 + rand() * 6,
      };
    };

    // rasi Crux + Alfa & Beta Centauri (posisi relatif, satuan s)
    const CRUX: [number, number, number][] = [[0, -1, 1.5], [0.12, 1, 1.9], [-0.72, 0.05, 1.4], [0.62, -0.18, 1.3], [0.28, 0.4, 0.9]];
    const POINTERS: [number, number][] = [[-1.9, 1.75], [-2.85, 2.15]]; // Beta, Alfa Centauri
    const drawConstellation = (time: number) => {
      if (w < 640) return;
      const narrow = w < 1024;
      const s = Math.min(w, h) * (narrow ? 0.05 : 0.055);
      const ox = w * (narrow ? 0.8 : 0.42), oy = Math.max(110, h * (narrow ? 0.12 : 0.14));
      const P = (q: [number, number] | [number, number, number]) => [ox + q[0] * s, oy + q[1] * s] as const;
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = "#cfd8ff";
      ctx.lineWidth = 0.8;
      ctx.setLineDash([]);
      ctx.beginPath();
      const [a, b, c, d] = CRUX.map(P);
      ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
      ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]);
      ctx.stroke();
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      const [be, al] = POINTERS.map(P);
      ctx.moveTo(al[0], al[1]); ctx.lineTo(be[0], be[1]);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const q of CRUX) {
        const [x, y] = P(q);
        sparkle(x, y, q[2], 0.85);
      }
      sparkle(be[0], be[1], 1.6, 0.9);
      // Alfa Centauri: bintang ganda keemasan, berdenyut pelan
      const pulse = reduce ? 1 : 0.85 + 0.15 * Math.sin(time * 1.3);
      const R = s * 0.9 * pulse;
      const rg = ctx.createRadialGradient(al[0], al[1], 0, al[0], al[1], R);
      rg.addColorStop(0, "rgba(255,236,180,0.75)");
      rg.addColorStop(0.35, "rgba(255,214,140,0.25)");
      rg.addColorStop(1, "rgba(255,214,140,0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(al[0], al[1], R, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.7 * pulse;
      ctx.fillStyle = "#fff4d6";
      ctx.fillRect(al[0] - s * 0.7, al[1] - 0.5, s * 1.4, 1);
      ctx.fillRect(al[0] - 0.5, al[1] - s * 0.7, 1, s * 1.4);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fffaf0";
      ctx.beginPath(); ctx.arc(al[0] - 1.6, al[1], 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffe2a0";
      ctx.beginPath(); ctx.arc(al[0] + 2.2, al[1] + 0.6, 1.5, 0, Math.PI * 2); ctx.fill();
    };

    const resize = () => {
      const r = el.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      paintSky();
      makeStars();
      if (reduce) draw(0, 0);
    };

    const sparkle = (x: number, y: number, r: number, a: number) => {
      ctx.globalAlpha = a;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (r > 1.5) {
        ctx.globalAlpha = a * 0.55;
        ctx.fillRect(x - r * 3, y - 0.4, r * 6, 0.8);
        ctx.fillRect(x - 0.4, y - r * 3, 0.8, r * 6);
      }
    };

    const rocketSize = () => Math.max(60, Math.min(140, h * 0.17));

    const draw = (time: number, dt: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.drawImage(sky, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const s of stars) {
        const tw = reduce ? 1 : 0.55 + 0.45 * Math.sin(time * s.tw + s.ph);
        if (!reduce) {
          s.x -= s.v * dt;
          if (s.x < -4) s.x += w + 8;
        }
        sparkle(s.x, s.y, s.r, s.a * tw);
      }
      drawConstellation(time);

      // butir cahaya hangat naik pelan, bergoyang, memudar di atas
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reduce) {
          m.age += dt;
          m.y -= m.v * dt;
          if (m.age > m.life || m.y < h * 0.25) { motes[i] = newMote(); continue; }
        }
        const k = m.age / m.life;
        const x = m.x + Math.sin(time * 0.8 + m.ph) * 8;
        const a = Math.sin(Math.PI * Math.min(1, k)) * 0.75;
        const rg = ctx.createRadialGradient(x, m.y, 0, x, m.y, m.r * 4);
        rg.addColorStop(0, "rgba(255,226,180,0.9)");
        rg.addColorStop(1, "rgba(255,190,150,0)");
        ctx.globalAlpha = a;
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(x, m.y, m.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // bintang jatuh
      if (!reduce) {
        nextShoot -= dt;
        if (nextShoot <= 0) {
          nextShoot = 4 + rand() * 4;
          const sp = Math.max(w, 900) * 0.9;
          shoots.push({ x: w * (0.35 + rand() * 0.6), y: h * rand() * 0.25, vx: -sp * (0.8 + rand() * 0.3), vy: sp * 0.38, age: 0, life: 0.9 });
        }
        shoots = shoots.filter((s) => (s.age += dt) < s.life);
        for (const s of shoots) {
          const k = s.age / s.life;
          const x = s.x + s.vx * s.age, y = s.y + s.vy * s.age;
          const len = 150;
          const n = Math.hypot(s.vx, s.vy);
          const gx = x - (s.vx / n) * len, gy = y - (s.vy / n) * len;
          const lg = ctx.createLinearGradient(x, y, gx, gy);
          lg.addColorStop(0, `rgba(255,255,255,${0.95 * (1 - k)})`);
          lg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(gx, gy);
          ctx.stroke();
        }
      }

      // roket + asap
      const narrow = w < 1024;
      const size = rocketSize();
      let show = false;
      let pos = path(0.55, w, h, narrow);
      if (reduce) {
        pos = { x: w * (narrow ? 0.82 : 0.42), y: h * 0.16, ang: -Math.PI / 2 - 0.5 };
        show = true;
      } else {
        const c = time - FIRST;
        if (c >= 0) {
          const k = (c % CYCLE) / FLIGHT;
          if (k <= 1) {
            show = true;
            // percepatan: lambat saat lepas landas, makin cepat
            pos = path(Math.pow(k, 1.45), w, h, narrow);
            // keluarkan kepulan asap dari nosel
            const back = pos.ang + Math.PI;
            const nx = pos.x + Math.cos(back) * size * 0.42;
            const ny = pos.y + Math.sin(back) * size * 0.42;
            for (let i = 0; i < 3; i++) {
              const sp = 20 + rand() * 40;
              const a = back + (rand() - 0.5) * 0.9;
              puffs.push({ x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp + 8, r: 3 + rand() * 4, life: 1.4 + rand() * 1.2, age: 0 });
            }
          }
        }
        puffs = puffs.filter((p) => (p.age += dt) < p.life);
        for (const p of puffs) {
          const k = p.age / p.life;
          const x = p.x + p.vx * p.age, y = p.y + p.vy * p.age;
          const r = p.r + k * 26;
          ctx.globalAlpha = 0.55 * (1 - k) * (1 - k);
          const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
          rg.addColorStop(0, k < 0.12 ? "#ffd9a8" : "#ece8ff");
          rg.addColorStop(1, "rgba(236,232,255,0)");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      rk.style.opacity = show ? "1" : "0";
      rk.style.width = `${size * 0.48}px`;
      rk.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${pos.ang + Math.PI / 2}rad)`;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!t0) t0 = now;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      draw((now - t0) / 1000, dt);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden && !el.closest("[data-hold]")) start();
      else stop();
    });
    io.observe(el);
    const onVis = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVis);
    // tombol jeda di hero menyetel data-hold pada section
    const section = el.closest("section");
    const mo = section ? new MutationObserver(() => (section.hasAttribute("data-hold") ? stop() : visible && start())) : null;
    if (section && mo) mo.observe(section, { attributes: true, attributeFilter: ["data-hold"] });
    if (reduce) draw(0, 0);
    else start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden className="absolute inset-0 -z-20 overflow-hidden bg-[#1e2370]">
      <canvas ref={cvs} className="absolute inset-0 size-full" />
      {/* roket: z di bawah foto siswa (foto ada di lapisan di atas komponen ini) */}
      <div ref={rocket} className="absolute left-0 top-0 opacity-0 will-change-transform" style={{ width: 40 }}>
        <Rocket uid="hero" className="w-full drop-shadow-[0_8px_18px_rgba(255,150,120,0.35)]" />
      </div>
    </div>
  );
}
