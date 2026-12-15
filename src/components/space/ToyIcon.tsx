import Image from "next/image";
import { Icon } from "../icons";

/*
  Ikon mainan 3D (ChatGPT Tahap 4-6, dipotong scripts/slice_grid.py ke public/ikon/*.webp, 160 px persegi).
  Kunci = nama ikon yang sudah dipakai di content/*.ts, jadi konten tidak perlu diubah.
  Nama yang belum punya gambar mainan otomatis memakai ikon garis lama (Icon), supaya tidak ada yang kosong.
  Selalu dekoratif (alt=""): teks di sebelahnya sudah menjelaskan.
*/
const ART: Record<string, string> = {
  // Program (t4)
  quran: "program-tahfidz", sun: "program-dhuha", masjid: "program-berjamaah", calc: "program-matematika",
  ssc: "program-ssc", project: "program-pbl", trophy: "program-olimpiade", reflect: "program-refleksi",
  parents: "program-parents", palette: "program-kreativitas", expo: "program-expo", trip: "program-fieldtrip",
  // LSSC (t5)
  // ppi: bukan lagi kepingan puzzle (panduan aset: hindari simbol puzzle untuk inklusi), pakai buku berhati (putaran 60)
  psikolog: "lssc-psikolog", ppi: "program-refleksi", terapi: "lssc-terapi", manik: "lssc-manik", yoga: "lssc-yoga",
  puzzle: "lssc-puzzle", seimbang: "lssc-seimbang", gambar: "lssc-gambar", kancing: "lssc-kancing",
  // Fasilitas tiap kelas (t6)
  proyektor: "kelas-proyektor", ac: "kelas-ac", cctv: "kelas-cctv", internet: "kelas-internet",
};

export const hasToyIcon = (name: string) => name in ART;

export function ToyIcon({ name, size = 40, className = "" }: { name: string; size?: number; className?: string }) {
  const art = ART[name];
  if (!art) return <Icon name={name} size={Math.round(size * 0.48)} />;
  return (
    <Image
      src={`/ikon/${art}.webp`}
      alt=""
      aria-hidden
      width={160}
      height={160}
      sizes={`${size}px`}
      draggable={false}
      className={`select-none drop-shadow-[0_3px_4px_rgb(20_50_100/0.22)] ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
