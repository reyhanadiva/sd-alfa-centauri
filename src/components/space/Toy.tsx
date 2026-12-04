import Image from "next/image";

/*
  Ilustrasi mainan 3D (dibuat di ChatGPT Images dari lembar gaya "Langit siang mainan", Des 2026),
  dipotong per objek ke public/toys/*.webp. Semua dekoratif: alt kosong + aria-hidden.
  Ukuran asli dicatat di sini supaya browser memesan ruang yang tepat (tanpa lompatan tata letak).
  Mengganti/menambah gambar: simpan WebP transparan di public/toys/, lalu tambahkan nama + ukurannya di TOYS.
*/
export const TOYS = {
  astronaut: [276, 330],
  "book-rocket": [365, 340],
  cloud: [326, 227],
  moon: [287, 280],
  "planet-blue": [282, 273],
  "planet-orange": [350, 259],
  rocket: [262, 332],
  "rocket-hero": [420, 551],
  satellite: [367, 244],
  star: [315, 299],
  telescope: [334, 343],
  trophy: [344, 326],
  ufo: [344, 282],
} as const;

export type ToyName = keyof typeof TOYS;

export function Toy({
  name, className = "", style, sizes = "160px", priority = false,
}: { name: ToyName; className?: string; style?: React.CSSProperties; sizes?: string; priority?: boolean }) {
  const [w, h] = TOYS[name];
  return (
    <Image
      src={`/toys/${name}.webp`}
      alt=""
      aria-hidden
      width={w}
      height={h}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={`select-none ${className}`}
      style={style}
    />
  );
}
