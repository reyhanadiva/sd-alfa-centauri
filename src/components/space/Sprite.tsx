/*
  Pemutar sprite sheet untuk animasi frame-per-frame hasil ChatGPT (mis. api roket, alien berkedip, astronot melambai).

  Siapkan gambarnya dulu dengan `python3 scripts/sprite_sheet.py` (memotong grid, menghapus latar magenta,
  meratakan posisi tiap frame, lalu menyusunnya jadi SATU BARIS frame berukuran sama dalam WebP).
  Komponen ini lalu menggeser gambar satu frame demi satu frame dengan CSS `steps()`: ringan, tanpa JavaScript.

  - Dekoratif: aria-hidden (sprite tidak membawa informasi).
  - "Kurangi gerakan": berhenti di frame `still` (default frame pertama).
  - Ikut berhenti bila induknya diberi data-paused / data-hold (aturan global di globals.css).
*/
type Props = {
  src: string; // WebP satu baris frame, mis. /sprites/rocket-flame.webp
  frames: number; // jumlah frame dalam baris
  w: number; // lebar satu frame (px asli), untuk rasio
  h: number; // tinggi satu frame (px asli)
  fps?: number; // kecepatan, default 10 frame per detik
  still?: number; // frame yang ditampilkan saat animasi dimatikan
  className?: string;
  style?: React.CSSProperties;
};

export function Sprite({ src, frames, w, h, fps = 10, still = 0, className = "", style }: Props) {
  return (
    <div
      aria-hidden
      className={`sprite bg-no-repeat ${className}`}
      style={{
        aspectRatio: `${w} / ${h}`,
        backgroundImage: `url(${src})`,
        backgroundSize: `${frames * 100}% 100%`,
        "--frames": frames,
        "--dur": `${frames / fps}s`,
        "--still": `${frames > 1 ? (still / (frames - 1)) * 100 : 0}%`,
        ...style,
      } as React.CSSProperties}
    />
  );
}
