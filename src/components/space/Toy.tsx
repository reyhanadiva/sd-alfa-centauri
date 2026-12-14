import Image from "next/image";

/*
  Ilustrasi mainan 3D (dibuat di ChatGPT Images dari lembar gaya "Langit siang mainan", Des 2026),
  dipotong per objek ke public/toys/*.webp. Semua dekoratif: alt kosong + aria-hidden.
  Ukuran asli dicatat di sini supaya browser memesan ruang yang tepat (tanpa lompatan tata letak).
  Mengganti/menambah gambar: simpan WebP transparan di public/toys/, lalu tambahkan nama + ukurannya di TOYS.
*/
export const TOYS = {
  // lembar gaya pertama (Des 2026)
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
  // t8: detail langit siang
  balloon: [265, 360],
  "paper-plane": [332, 255],
  kite: [277, 360],
  blimp: [360, 290],
  birds: [306, 285],
  rainbow: [360, 239],
  plane: [360, 241],
  "cloud-sparkle": [342, 268],
  // t9: variasi awan
  "cloud-wide": [485, 254],
  "cloud-tall": [458, 351],
  "cloud-small": [317, 237],
  "cloud-long": [519, 231],
  "cloud-mid": [417, 274],
  "cloud-tiny": [283, 201],
  // t10: kota mainan (sekolah, bus, rumah, bukit)
  "toy-town": [2172, 541],
  // t11: benda sekolah untuk Guru & staf
  chalkboard: [314, 360],
  globe: [271, 360],
  books: [326, 360],
  pencils: [248, 360],
  "ruler-set": [360, 336],
  bell: [266, 360],
  // t12: bintang kembar Alfa Centauri (CTA)
  "star-smile": [420, 397],
  "star-red": [420, 389],
  // t13: pangkalan antariksa mainan (footer). Roda terpisah supaya bisa berputar.
  "rover-body": [420, 359],
  "rover-wheel": [315, 316],
  "dome-big": [420, 311],
  "dome-small": [362, 279],
  dish: [294, 394],
  tower: [187, 404],
  // t16: properti padang mengilap (disimpan, diganti t18)
  "tree-big": [318, 360],
  "tree-small": [279, 353],
  bush: [360, 225],
  "flowers-white": [360, 304],
  "flowers-pink": [360, 302],
  "grass-tuft": [360, 288],
  // t18: properti padang matte bercahaya senja (footer)
  "m-grove": [360, 308],
  "m-tree": [284, 360],
  "m-bush": [360, 217],
  "m-flowers": [360, 196],
  "m-grass": [360, 250],
  "m-trees-far": [360, 190],
  // t19: aksen Testimoni & Inklusi
  "chat-heart": [360, 311],
  "pot-sprout": [248, 360],
  // t20: bunga liar latar depan footer (detail, matte)
  "fg-daisies": [480, 237],
  "fg-cosmos": [480, 316],
  "fg-foxtail": [480, 309],
  "fg-clover": [480, 209],
} as const;

export type ToyName = keyof typeof TOYS;

// Versi resolusi tinggi (2x) untuk mainan yang tampil besar. Nama berkas baru supaya cache gambar Vercel tidak memakai versi lama.
// Ukuran di TOYS tetap ukuran tampil asli (rasio sama), jadi tata letak tidak berubah.
const FILE: Partial<Record<ToyName, string>> = {
  cloud: "cloud-v2",
  "cloud-long": "cloud-long-v2",
  "cloud-small": "cloud-small-v2",
  "planet-orange": "planet-orange-v2",
};

export function Toy({
  name, className = "", style, sizes = "160px", priority = false,
}: { name: ToyName; className?: string; style?: React.CSSProperties; sizes?: string; priority?: boolean }) {
  const [w, h] = TOYS[name];
  return (
    <Image
      src={`/toys/${FILE[name] ?? name}.webp`}
      alt=""
      aria-hidden
      width={w}
      height={h}
      sizes={sizes}
      loading={priority ? "eager" : undefined}
      draggable={false}
      className={`select-none ${className}`}
      style={style}
    />
  );
}
