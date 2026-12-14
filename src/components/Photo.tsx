"use client";

import Image from "next/image";
import { useState } from "react";
import { Camera } from "lucide-react";

type Props = {
  /**
   * - Path lokal ("/images/...") → next/image (dioptimasi).
   * - URL foto stok Pexels (atau URL lain) → dimuat langsung dari sumbernya; kalau gagal tampil placeholder.
   * - Kosong → placeholder berlabel.
   */
  src?: string;
  alt: string;
  /** Deskripsi foto yang dibutuhkan, tampil di placeholder. */
  label: string;
  /** Induk (mis. tombol) sudah punya label sendiri: placeholder disembunyikan dari pembaca layar. */
  decorative?: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Titik fokus potongan (CSS object-position, mis. "50% 88%"). Kosong = tengah. */
  position?: string;
};

const tones = [
  "from-brand-300 via-brand-200 to-brand-100",
  "from-brand-200 via-[#dbeafe] to-[#e0f2fe]",
  "from-[#bfdbfe] via-brand-100 to-[#e0e7ff]",
  "from-brand-400/70 via-brand-200 to-[#e6f9f0]",
];
const hash = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

// Foto stok Pexels: beberapa lebar supaya browser memilih yang pas (Pexels sendiri mengirim AVIF/WebP lewat auto=compress).
const PEXELS_W = [640, 960, 1280, 1920, 2560];
const pexelsSrcSet = (url: string) =>
  url.includes("images.pexels.com") ? PEXELS_W.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(", ") : undefined;

// Induk harus `relative` dengan ukuran/aspect-ratio sendiri.
export function Photo({ src, alt, label, sizes, priority, decorative = false, className = "", position }: Props) {
  const style = position ? { objectPosition: position } : undefined;
  // stage: urutan sumber yang dicoba untuk `src` ini (0 = pertama). Berganti src → mulai dari awal.
  const [st, setSt] = useState({ src, stage: 0 });
  const stage = st.src === src ? st.stage : 0;
  const next = () => setSt({ src, stage: stage + 1 });

  const remote = !!src && /^https?:\/\//.test(src);
  // Lokal: 0 = dioptimasi Vercel (/_next/image), 1 = file asli langsung (kalau optimasi gagal/kuota habis), lalu placeholder.
  const sources = src ? (remote ? [src] : [src, src]) : [];
  const current = sources[stage];
  const failed = !current;

  return (
    <>
      {/* Placeholder selalu di bawah: kalau foto belum/tidak termuat, tidak ada lubang kosong */}
      {(failed || remote) && (
        <div
          role={failed && !decorative ? "img" : undefined}
          aria-label={failed && !decorative ? label : undefined}
          aria-hidden={failed && !decorative ? undefined : true}
          className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${tones[hash(label) % tones.length]}`}
        >
          <Camera aria-hidden strokeWidth={1.25} className="absolute -right-6 -top-6 size-40 rotate-12 text-white/40" />
          {/* label tidak diulang bila induknya sudah menampilkan judul (mis. kartu galeri) */}
          {!decorative && (
            <div className="absolute inset-0 grid place-items-center p-4">
              <span className="max-w-[85%] rounded-full bg-white/80 px-3.5 py-1.5 text-center text-[14px] font-semibold leading-tight text-navy-800 shadow-sm backdrop-blur">
                {label}
              </span>
            </div>
          )}
        </div>
      )}

      {current && !remote && (
        <Image key={stage} src={current} alt={alt} fill sizes={sizes} quality={80} unoptimized={stage > 0} loading={priority ? "eager" : undefined} fetchPriority={priority ? "high" : undefined} onError={next} className={`object-cover ${className}`} style={style} />
      )}
      {current && remote && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={current}
          src={current}
          srcSet={pexelsSrcSet(current)}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={next}
          className={`absolute inset-0 size-full object-cover ${className}`}
          style={style}
        />
      )}
    </>
  );
}
