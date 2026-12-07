"use client";

import { useEffect, useRef } from "react";
import { Sprite } from "../space/Sprite";
import { Toy } from "../space/Toy";

/*
  Langit hero "Langit siang mainan" (canvas) + roket yang meluncur.
  Siang yang cerah seperti langit-langit kamar bermain: biru langit, cahaya matahari hangat di belakang foto siswa,
  awan empuk bergaya mainan (putih, bawahnya kebiruan) yang hanyut pelan dalam tiga lapis kedalaman.

  Yang digambar di canvas:
   - langit + cahaya matahari + kabut tipis dekat cakrawala (digambar sekali ke kanvas statis)
   - awan: bentuk dibuat sekali sebagai sprite, lalu digeser tiap frame (lapis jauh lambat, lapis dekat lebih cepat)
   - kilau kecil berkelip di langit
   - asap roket putih empuk yang membesar dan memudar di jejak roket
  Roket sendiri elemen SVG (api berkedip lewat CSS) yang posisinya dihitung tiap frame di lengkung Bezier:
  muncul dari balik foto siswa, naik melengkung ke kiri atas, keluar layar. Siklus 14 detik.

  Hemat: berhenti saat hero di luar layar atau tab tersembunyi; tanpa gerak (reduce motion) cukup satu frame diam
  dengan roket "parkir" di langit kiri atas.
*/

const CYCLE = 14; // detik per peluncuran
const FLIGHT = 6.2; // detik roket terlihat terbang
const FIRST = 1.4; // peluncuran pertama setelah halaman dibuka

type Cloud = { img: HTMLCanvasElement; x: number; y: number; w: number; h: number; v: number; a: number };
type Glint = { x: number; y: number; r: number; tw: number; ph: number };
type Puff = { x: number; y: number; vx: number; vy: number; r: number; life: number; age: number };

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

/* Awan mainan: gabungan lingkaran dengan dasar rata, diwarnai putih hangat di atas dan biru lembut di bawah. */
function makeCloud(rand: () => number, cw: number, dpr: number) {
  const ch = cw * 0.56;
  const c = document.createElement("canvas");
  c.width = Math.ceil(cw * dpr);
  c.height = Math.ceil(ch * dpr);
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  const base = ch * 0.78;
  const puffs: [number, number, number][] = [];
  const n = 4 + Math.floor(rand() * 3);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const r = cw * (0.11 + rand() * 0.07) * (1 - Math.abs(t - 0.5) * 0.9);
    puffs.push([cw * (0.12 + t * 0.76), base - r * 0.55, r]);
  }
  // satu-dua gumpal besar di tengah atas
  puffs.push([cw * (0.42 + rand() * 0.12), base - cw * 0.2, cw * (0.17 + rand() * 0.05)]);
  if (rand() > 0.4) puffs.push([cw * (0.6 + rand() * 0.1), base - cw * 0.14, cw * (0.13 + rand() * 0.04)]);
  g.fillStyle = "#fff";
  g.beginPath();
  for (const [x, y, r] of puffs) {
    g.moveTo(x + r, y);
    g.arc(x, y, r, 0, Math.PI * 2);
  }
  const rr = ch * 0.12;
  g.roundRect(cw * 0.08, base - rr * 2, cw * 0.84, rr * 2, rr);
  g.fill();
  g.globalCompositeOperation = "source-atop";
  const lg = g.createLinearGradient(0, 0, 0, ch);
  lg.addColorStop(0, "#fffdf6");
  lg.addColorStop(0.5, "#ffffff");
  lg.addColorStop(0.78, "#e3f0fb");
  lg.addColorStop(1, "#bcd8ef");
  g.fillStyle = lg;
  g.fillRect(0, 0, cw, ch);
  // cahaya matahari hangat di sisi kanan atas tiap gumpal
  for (const [x, y, r] of puffs) {
    const rg = g.createRadialGradient(x + r * 0.35, y - r * 0.45, 0, x + r * 0.35, y - r * 0.45, r * 0.9);
    rg.addColorStop(0, "rgba(255,248,226,0.9)");
    rg.addColorStop(1, "rgba(255,248,226,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // bayangan lembut di sela gumpal bagian bawah
  const ao = g.createLinearGradient(0, base - ch * 0.18, 0, base);
  ao.addColorStop(0, "rgba(150,190,225,0)");
  ao.addColorStop(1, "rgba(150,190,225,0.45)");
  g.fillStyle = ao;
  g.fillRect(0, base - ch * 0.18, cw, ch * 0.18);
  return { img: c, w: cw, h: ch };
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
    const sky = document.createElement("canvas");
    let clouds: Cloud[] = [];
    let glints: Glint[] = [];
    let puffs: Puff[] = [];
    let raf = 0, t0 = 0, last = 0, running = false, visible = true;
    const rand = rng(20090712);

    const paintSky = () => {
      sky.width = canvas.width;
      sky.height = canvas.height;
      const g = sky.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const lg = g.createLinearGradient(0, 0, 0, h);
      lg.addColorStop(0, "#3ba7ee");
      lg.addColorStop(0.38, "#48b9f2");
      lg.addColorStop(0.72, "#8fd3fb");
      lg.addColorStop(1, "#cdeeff");
      g.fillStyle = lg;
      g.fillRect(0, 0, w, h);
      const narrow = w < 1024;
      // matahari: cahaya hangat di belakang foto siswa
      const sx = narrow ? w * 0.6 : w * 0.74, sy = narrow ? h * 0.62 : h * 0.42, sr = Math.max(w, h) * 0.6;
      const sun = g.createRadialGradient(sx, sy, 0, sx, sy, sr);
      sun.addColorStop(0, "rgba(255,246,210,0.95)");
      sun.addColorStop(0.18, "rgba(255,234,170,0.55)");
      sun.addColorStop(0.45, "rgba(255,226,160,0.16)");
      sun.addColorStop(1, "rgba(255,226,160,0)");
      g.fillStyle = sun;
      g.fillRect(0, 0, w, h);
      // kabut tipis dekat cakrawala
      const hz = g.createLinearGradient(0, h * 0.6, 0, h);
      hz.addColorStop(0, "rgba(255,255,255,0)");
      hz.addColorStop(1, "rgba(255,255,255,0.45)");
      g.fillStyle = hz;
      g.fillRect(0, h * 0.6, w, h * 0.4);
    };

    const makeClouds = () => {
      const narrow = w < 1024;
      const layers: [number, number, number, number, number][] = narrow
        ? [[0.34, 2, 5, 0.75, 0.1], [0.55, 2, 9, 0.92, 0.18], [0.8, 1, 14, 1, 0.3]]
        : [[0.15, 3, 6, 0.7, 0.04], [0.22, 3, 11, 0.9, 0.12], [0.3, 2, 17, 1, 0.22]];
      clouds = [];
      for (const [size, count, v, a, top] of layers) {
        for (let i = 0; i < count; i++) {
          const cw = w * size * (0.75 + rand() * 0.5);
          const c = makeCloud(rand, Math.min(cw, 560), dpr);
          clouds.push({
            img: c.img, w: c.w, h: c.h, v, a,
            x: ((i + rand() * 0.6) / count) * (w + c.w) - c.w * 0.5,
            y: h * (top + rand() * (narrow ? 0.18 : 0.42)),
          });
        }
      }
      clouds.sort((p, q) => p.v - q.v);
    };

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(1.5, window.devicePixelRatio || 1); // langit & awan lembut: 1.5x sudah tajam, kerja gambar jauh lebih ringan
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      paintSky();
      makeClouds();
      glints = Array.from({ length: Math.round(Math.min(18, w / 70)) }, () => ({
        x: rand() * w,
        y: rand() * h * 0.7,
        r: 1.6 + rand() * 2.4,
        tw: 0.8 + rand() * 1.6,
        ph: rand() * Math.PI * 2,
      }));
      if (reduce) draw(0, 0);
    };

    const glint = (x: number, y: number, r: number, a: number) => {
      ctx.globalAlpha = a;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.6);
      ctx.quadraticCurveTo(x, y, x + r * 2.6, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.6);
      ctx.quadraticCurveTo(x, y, x - r * 2.6, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.6);
      ctx.fill();
    };

    const rocketSize = () => Math.max(60, Math.min(140, h * 0.17));

    const draw = (time: number, dt: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.drawImage(sky, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const c of clouds) {
        if (!reduce) {
          c.x -= c.v * dt;
          if (c.x + c.w < -10) c.x = w + 10 + rand() * w * 0.2;
        }
        ctx.globalAlpha = c.a;
        ctx.drawImage(c.img, c.x, c.y, c.w, c.h);
      }

      for (const s of glints) {
        const tw = reduce ? 0.7 : Math.max(0, Math.sin(time * s.tw + s.ph));
        glint(s.x, s.y, s.r, tw * 0.85);
      }
      ctx.globalAlpha = 1;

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
            const back = pos.ang + Math.PI;
            const nx = pos.x + Math.cos(back) * size * 0.42;
            const ny = pos.y + Math.sin(back) * size * 0.42;
            for (let i = 0; i < 3; i++) {
              const sp = 18 + rand() * 36;
              const a = back + (rand() - 0.5) * 0.9;
              puffs.push({ x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp + 6, r: 4 + rand() * 5, life: 1.6 + rand() * 1.4, age: 0 });
            }
          }
        }
        puffs = puffs.filter((p) => (p.age += dt) < p.life);
        // asap mainan: bulatan putih empuk, sisi bawah kebiruan
        for (const p of puffs) {
          const k = p.age / p.life;
          const x = p.x + p.vx * p.age, y = p.y + p.vy * p.age;
          const r = p.r + k * 24;
          ctx.globalAlpha = 0.85 * (1 - k) * (1 - k * 0.6);
          const rg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
          rg.addColorStop(0, k < 0.1 ? "#ffe2a8" : "#ffffff");
          rg.addColorStop(0.7, k < 0.1 ? "#ffc27a" : "#eef6fd");
          rg.addColorStop(1, "rgba(200,224,244,0)");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      rk.style.opacity = show ? "1" : "0";
      rk.style.width = `${size * 0.56}px`;
      rk.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${pos.ang + Math.PI / 2}rad)`;
    };

    // Hemat kerja (baterai HP): di luar penerbangan roket, awan & kilau digambar ±30 fps (geraknya pelan, tetap mulus);
    // saat roket terbang dan asapnya masih ada, setiap frame.
    const busy = (time: number) => {
      const c = time - FIRST;
      return puffs.length > 0 || (c >= 0 && (c % CYCLE) / FLIGHT <= 1);
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!t0) t0 = now;
      const time = (now - t0) / 1000;
      if (last && now - last < 31 && !busy(time)) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      draw(time, dt);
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

    // Awan dibuat (cukup berat) saat browser senggang, bukan saat halaman pertama tampil: menjaga kecepatan
    // tampil di HP. Sebelum itu latar CSS (gradasi yang sama) sudah menampilkan langitnya.
    const ro = new ResizeObserver(() => booted && resize());
    let booted = false;
    let io: IntersectionObserver | undefined;
    const onVis = () => (document.hidden ? stop() : visible && start());
    const section = el.closest("section");
    const mo = section ? new MutationObserver(() => (section.hasAttribute("data-hold") ? stop() : visible && start())) : null;
    const boot = () => {
      booted = true;
      resize();
      ro.observe(el);
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !document.hidden && !el.closest("[data-hold]")) start();
        else stop();
      });
      io.observe(el);
      document.addEventListener("visibilitychange", onVis);
      // tombol jeda di hero menyetel data-hold pada section
      if (section && mo) mo.observe(section, { attributes: true, attributeFilter: ["data-hold"] });
      if (reduce) draw(0, 0);
      else start();
    };
    const ric = typeof window.requestIdleCallback === "function";
    const idle = ric ? window.requestIdleCallback(boot, { timeout: 1500 }) : setTimeout(boot, 300);

    return () => {
      if (ric) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      stop();
      ro.disconnect();
      io?.disconnect();
      mo?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden className="absolute inset-0 -z-20 overflow-hidden bg-[linear-gradient(180deg,#3ba7ee_0%,#48b9f2_38%,#8fd3fb_72%,#cdeeff_100%)]">
      <canvas ref={cvs} className="absolute inset-0 size-full" />
      {/* roket: z di bawah foto siswa (foto ada di lapisan di atas komponen ini) */}
      <div ref={rocket} className="absolute left-0 top-0 opacity-0 will-change-transform" style={{ width: 40 }}>
        {/* roket mainan glossy (ChatGPT) + api sprite 6 frame (ChatGPT) tepat di bawah nosel */}
        <Sprite src="/sprites/rocket-flame.webp" frames={6} w={171} h={220} fps={14} className="absolute left-1/2 top-[93%] w-[46%] -translate-x-1/2" />
        <Toy name="rocket-hero" priority sizes="120px" className="relative h-auto w-full drop-shadow-[0_10px_14px_rgba(20,70,140,0.3)]" />
      </div>
    </div>
  );
}
