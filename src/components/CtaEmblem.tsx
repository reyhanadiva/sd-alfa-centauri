import { Star } from "./Doodles";
import { Toy } from "./space/Toy";

/*
  Lambang di pusat CTA: BINTANG KEMBAR yang bergerak melingkar (8 Des 2026: "style yang sebelumnya banget lebih
  oke"; roket/planet/rasi tidak dipakai). Alfa Centauri memang sistem bintang ganda, jadi dua bintang yang saling
  mengitari adalah lambang nama sekolah. Pilihan, semuanya tanpa wajah dan tanpa tulisan:
  - "kembar"      : versi awal. Bintang putih besar + bintang kuning kecil mengitari cincin putus-putus,
                    satu putaran 14 detik, cahaya lembut berdenyut di belakang.
  - "kembar-jejak": sama, ditambah jejak cahaya tipis yang mengikuti kedua bintang di cincin.
  - "mainan"      : bintang mainan 3D (kuning + merah, tanpa wajah) mengitari cincin, tetap tegak.
  Semua dekoratif (aria-hidden); gerak mati otomatis saat "kurangi gerakan".
*/
export type EmblemVariant = "kembar" | "kembar-jejak" | "mainan";

const vars = (v: Record<string, string>) => v as React.CSSProperties;

export function CtaEmblem({ variant }: { variant: EmblemVariant }) {
  if (variant === "mainan") {
    const dur = vars({ "--dur": "18s" });
    return (
      <div aria-hidden className="relative size-36 sm:size-44">
        <div className="glow-pulse absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgb(255_236_170/0.5),transparent_65%)]" />
        <div className="absolute inset-[10%] rounded-full border-2 border-dashed border-white/35" />
        <div className="spin absolute inset-0" style={dur}>
          <div className="spin-rev absolute left-1/2 top-[10%] w-[44%] -translate-x-1/2 -translate-y-1/2" style={dur}>
            <Toy name="star" sizes="(min-width: 640px) 80px, 64px" className="h-auto w-full drop-shadow-[0_10px_14px_rgb(20_50_140/0.35)]" />
          </div>
          <div className="spin-rev absolute bottom-[10%] left-1/2 w-[26%] -translate-x-1/2 translate-y-1/2" style={dur}>
            <Toy name="star-red" sizes="48px" className="h-auto w-full drop-shadow-[0_6px_10px_rgb(20_50_140/0.35)]" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className="relative size-32 sm:size-40">
      <div className="glow-pulse absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgb(255_244_200/0.55),transparent_65%)] blur-md" />
      <div className="absolute inset-3 rounded-full border border-dashed border-white/40" />
      {variant === "kembar-jejak" && (
        // jejak cahaya: dua busur pudar di cincin yang ikut berputar di belakang tiap bintang
        <div
          className="orbit absolute inset-3 rounded-full [background:conic-gradient(from_200deg,transparent_0deg,rgb(255_255_255/0.55)_150deg,transparent_160deg,transparent_200deg,rgb(255_226_122/0.6)_330deg,transparent_340deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),black_calc(100%-2.5px))]"
          style={vars({ "--dur": "14s" })}
        />
      )}
      <div className="orbit absolute inset-0" style={vars({ "--dur": "14s" })}>
        <Star className="absolute left-1/2 top-0 size-[38%] -translate-x-1/2 -translate-y-1/4 text-white drop-shadow-[0_0_14px_rgba(255,255,255,0.95)]" />
        <Star className="absolute bottom-0 left-1/2 size-[22%] -translate-x-1/2 translate-y-1/4 text-[#ffe08a] drop-shadow-[0_0_12px_rgba(255,224,138,0.95)]" />
      </div>
    </div>
  );
}
