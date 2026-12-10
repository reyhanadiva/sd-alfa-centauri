"use client";

import { useEffect, useRef } from "react";
import { Sprite } from "../space/Sprite";
import { Toy } from "../space/Toy";
import { hitsBirds, predictBird } from "@/lib/birds";

/*
  Langit hero "Langit siang mainan" (canvas) + roket yang meluncur.
  Siang yang cerah seperti langit-langit kamar bermain: biru langit, cahaya matahari hangat di belakang foto siswa,
  awan mainan 3D (aset t9, sama dengan awan CTA) yang hanyut pelan dalam tiga lapis kedalaman.

  Yang digambar di canvas:
   - langit + cahaya matahari + kabut tipis dekat cakrawala (digambar sekali ke kanvas statis)
   - awan: gambar awan mainan, digeser tiap frame (lapis jauh lambat & agak pudar, lapis dekat lebih cepat).
     Awan hanya melayang di ruang langit yang kosong: di layar lebar di atas judul, di ponsel di atas teks dan
     di antara teks dan foto (posisi teks diukur dari elemen [data-hero-copy]), jadi tidak pernah lewat di belakang tulisan.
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
const RETRY = 0.4; // detik: bila lintasan akan menabrak burung, peluncuran ditunda lalu dicek lagi
const MAX_WAIT = 31; // detik: batas penundaan = satu putaran burung (30 dtk), jadi praktis roket selalu menunggu burung lewat

type Cloud = { img: CanvasImageSource; x: number; y: number; w: number; h: number; v: number; a: number };

// awan mainan t9 (public/toys): nama, lebar, tinggi
const CLOUD_ART: [string, number, number][] = [
  ["cloud-wide", 485, 254],
  ["cloud-mid", 417, 274],
  ["cloud-small", 317, 237],
  ["cloud-long", 519, 231],
  ["cloud-tiny", 283, 201],
];
const loadArt = () =>
  Promise.all(
    CLOUD_ART.map(
      ([n]) =>
        new Promise<HTMLImageElement | null>((res) => {
          const im = new Image();
          im.decoding = "async";
          im.onload = () => res(im);
          im.onerror = () => res(null);
          im.src = `/toys/${n}.webp`;
        }),
    ),
  );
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
    // jadwal roket: flightStart = detik lepas landas (null = di darat), nextTry = kapan boleh mencoba meluncur lagi
    let flightStart: number | null = null, nextTry = FIRST, waitFrom = -1;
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

    let art: (HTMLImageElement | null)[] = [];
    const makeClouds = () => {
      const pics = art.map((im, i) => (im ? { im, aw: CLOUD_ART[i][1], ah: CLOUD_ART[i][2] } : null)).filter((p) => p !== null);
      clouds = [];
      if (!pics.length) return;
      const narrow = w < 1024;
      // ruang langit kosong, diukur dari blok teks hero
      const r = el.getBoundingClientRect();
      const copy = el.closest("section")?.querySelector("[data-hero-copy]")?.getBoundingClientRect();
      const copyTop = copy ? copy.top - r.top : h * 0.45;
      const copyBottom = copy ? copy.bottom - r.top : h * 0.45;
      const bands = {
        top: [h * (narrow ? 0.015 : 0.05), copyTop - 10] as const,
        low: [copyBottom + 14, h * 0.74] as const,
      };
      // [lebar relatif, jumlah, kecepatan px/dtk, opasitas, ruang]
      const layers: [number, number, number, number, keyof typeof bands][] = narrow
        ? [[0.2, 1, 4, 0.8, "top"], [0.3, 2, 7, 0.92, "low"], [0.42, 1, 11, 1, "low"]]
        : [[0.055, 3, 5, 0.78, "top"], [0.085, 2, 9, 0.92, "top"], [0.12, 2, 14, 1, "top"]];
      for (const [size, count, v, a, band] of layers) {
        const [b0, b1] = bands[band];
        for (let i = 0; i < count; i++) {
          const p = pics[Math.floor(rand() * pics.length)];
          let cw = Math.min(narrow ? 220 : 230, w * size * (0.8 + rand() * 0.4));
          let ch = (cw * p.ah) / p.aw;
          const room = b1 - b0;
          if (room < ch * 1.1) {
            // ruang sempit (layar pendek): kecilkan awan supaya tetap muat; terlalu sempit, lewati
            if (room < 24) continue;
            ch = room / 1.1;
            cw = (ch * p.aw) / p.ah;
          }
          clouds.push({
            img: p.im, w: cw, h: ch, v, a,
            x: ((i + rand() * 0.6) / count) * (w + cw) - cw * 0.5,
            y: b0 + rand() * Math.max(0, room - ch),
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

    // Burung hero (.bird-fly) ada di section yang sama; tersembunyi di ponsel/layar pendek (tidak perlu dicek).
    const willHitBird = (narrow: boolean, size: number) => {
      const birds = [predictBird(el.parentElement?.querySelector(".bird-fly"))];
      if (!birds[0]) return false;
      const r = el.getBoundingClientRect();
      const samples = [];
      for (let i = 0; i <= 48; i++) {
        const s = (i / 48) * FLIGHT;
        const q = path(Math.pow(s / FLIGHT, 1.45), w, h, narrow);
        samples.push({ s, x: r.left + q.x, y: r.top + q.y });
      }
      return hitsBirds(birds, samples, size * 0.45 + 24);
    };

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
        // ponsel/tablet tegak: langit atas terisi judul, jadi roket diam tidak ditampilkan (supaya tidak menutupi judul)
        show = !narrow;
      } else {
        // Sebelum meluncur: prediksi posisi burung selama penerbangan; bila lintasan akan mengenai burung
        // (atau jejak asapnya), tunda sebentar lalu cek lagi.
        if (flightStart === null && time >= nextTry) {
          if (waitFrom < 0) waitFrom = time;
          if (time - waitFrom > MAX_WAIT || !willHitBird(narrow, size)) {
            flightStart = time;
            waitFrom = -1;
          } else nextTry = time + RETRY;
        }
        if (flightStart !== null) {
          const k = (time - flightStart) / FLIGHT;
          if (k > 1) {
            flightStart = null;
            nextTry = time + (CYCLE - FLIGHT);
          } else {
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
    const busy = () => puffs.length > 0 || flightStart !== null;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!t0) t0 = now;
      const time = (now - t0) / 1000;
      if (last && now - last < 31 && !busy()) return;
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
      // tunggu juga huruf selesai dimuat: tinggi blok teks (penentu ruang awan) baru pasti setelahnya
      Promise.all([loadArt(), document.fonts?.ready]).then(([imgs]) => {
        art = imgs;
        makeClouds();
        if (reduce) draw(0, 0);
      });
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
