"use client";

import { useEffect, useRef } from "react";

// Menyimpan posisi kursor sebagai variabel CSS (--px, --py: -1..1) di elemen ini, supaya lapisan di dalamnya
// bisa bergeser dengan kedalaman berbeda (parallax) cukup lewat CSS. Hanya mouse; sentuh dan reduce-motion diam.
// Animasi loop di dalamnya dijeda saat elemen keluar layar (atribut data-paused, lihat globals.css).
export function PointerSky({ children, className = "", id, as: Tag = "div", ...rest }: { children: React.ReactNode; className?: string; id?: string; as?: "div" | "section"; "aria-labelledby"?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) delete el.dataset.paused;
      else el.dataset.paused = "";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const raf = useRef(0);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX: x, clientY: y } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", (((x - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty("--py", (((y - r.top) / r.height - 0.5) * 2).toFixed(3));
    });
  };
  const leave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };
  return (
    <Tag ref={ref} id={id} onPointerMove={move} onPointerLeave={leave} className={className} {...rest}>
      {children}
    </Tag>
  );
}
