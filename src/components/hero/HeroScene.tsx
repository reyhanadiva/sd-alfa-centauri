"use client";

import { useEffect, useRef } from "react";
import { Rocket } from "../space/Art";

/*
  Langit hero beranimasi (canvas) + roket yang meluncur. Terinspirasi lukisan hidup hero English Now,
  tapi bertema angkasa senja: nila di atas, ungu di bawah, cahaya jingga-merah muda di belakang foto siswa.

  Yang digambar di canvas:
   - langit + 3 awan nebula (digambar sekali ke kanvas statis)
   - 220 bintang: sebagian berkedip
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

type Star = { x: number; y: number; r: number; a: number; tw: number; ph: number };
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
      }));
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
        sparkle(s.x, s.y, s.r, s.a * tw);
      }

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
