"use client";

import { useEffect } from "react";

/*
  Hemat CPU & baterai HP: animasi BERULANG (melayang, berkedip, berputar, sprite) hanya berjalan di bagian yang
  sedang terlihat (±300 px di atas/bawah layar). Bagian lain diberi atribut data-offscreen; CSS di globals.css
  menjeda kelas-kelas animasi berulang di dalamnya. Animasi masuk satu kali (fade-up, kata naik) tidak disentuh.
*/
export function OffscreenPause() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("section[id], footer")];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) delete el.dataset.offscreen;
          else el.dataset.offscreen = "";
        }
      },
      { rootMargin: "300px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
