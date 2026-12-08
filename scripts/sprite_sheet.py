#!/usr/bin/env python3
"""
Rapikan sprite sheet hasil ChatGPT menjadi satu baris frame yang siap diputar komponen <Sprite>.

Hasil ChatGPT biasanya: frame tersusun dalam grid (mis. 4 x 2), posisinya sedikit bergeser antar frame,
dan latarnya kadang tidak benar-benar transparan. Skrip ini:
  1. memotong grid menjadi sel-sel,
  2. menghapus latar magenta (#FF00FF) atau latar polos lain bila diminta (--key),
  3. memangkas tiap frame ke isinya, lalu MERATAKAN posisinya pada titik jangkar yang sama
     (--anchor bottom = kaki/dasar sejajar, center = titik tengah sejajar, top = ujung atas sejajar,
      cell = pertahankan posisi asli di dalam sel; paling cocok bila ChatGPT sudah menaruh objek di tempat yang sama
      tiap sel dan hanya sebagian kecil yang bergerak, mis. tangan melambai;
      dark = sejajarkan titik tengah bagian paling gelap, mis. MATA, supaya badan diam dan hanya sayap/tangan
      yang bergerak; cocok untuk burung mengepak),
  4. menyusun ulang menjadi satu baris frame berukuran sama, menyimpan WebP + ringkasan ukuran.

Pakai:
  python3 scripts/sprite_sheet.py t2a-rocket-flame.png --cols 4 --rows 2 --anchor top \
      --out public/sprites/rocket-flame.webp --height 320
  python3 scripts/sprite_sheet.py t2b-alien-blink.png --cols 2 --rows 2 --key ff00ff --anchor center \
      --out public/sprites/alien-blink.webp

Lalu di halaman:
  <Sprite src="/sprites/rocket-flame.webp" frames={8} w={...} h={...} fps={12} />
(angka w dan h dicetak skrip ini di akhir.)

Butuh: Pillow dan numpy (pip install pillow numpy).
"""
import argparse
import json
import sys

import numpy as np
from PIL import Image


def key_out(im: Image.Image, hexcolor: str, tol: int) -> Image.Image:
    """Ubah piksel yang dekat warna kunci menjadi transparan, dengan tepi halus dan buang rona kunci di tepi."""
    a = np.asarray(im.convert("RGBA")).astype(np.float32)
    k = np.array([int(hexcolor[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)
    d = np.sqrt(((a[..., :3] - k) ** 2).sum(-1))
    lo, hi = tol, tol * 2.2
    alpha = np.clip((d - lo) / (hi - lo), 0, 1)
    # buang "tumpahan" warna kunci (mis. rona merah muda di tepi) dengan menarik warna menjauh dari kunci
    spill = (1 - alpha)[..., None]
    rgb = a[..., :3] - spill * 0.6 * (k - a[..., :3].mean(-1, keepdims=True)).clip(0, None) * (k > 128)
    out = np.dstack([np.clip(rgb, 0, 255), a[..., 3] * alpha])
    return Image.fromarray(out.astype(np.uint8), "RGBA")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("sheet")
    ap.add_argument("--cols", type=int, required=True)
    ap.add_argument("--rows", type=int, required=True)
    ap.add_argument("--frames", type=int, default=0, help="pakai N frame pertama saja (default: semua sel)")
    ap.add_argument("--key", default="", help="warna latar yang dihapus, mis. ff00ff (kosongkan bila sudah transparan)")
    ap.add_argument("--tol", type=int, default=60, help="toleransi warna kunci")
    ap.add_argument("--anchor", choices=["bottom", "center", "top", "cell", "dark"], default="bottom")
    ap.add_argument("--pad", type=int, default=8, help="ruang kosong di sekeliling isi frame (px)")
    ap.add_argument("--height", type=int, default=0, help="tinggi frame akhir (px); 0 = ukuran asli")
    ap.add_argument("--out", required=True)
    ap.add_argument("--quality", type=int, default=86)
    args = ap.parse_args()

    sheet = Image.open(args.sheet).convert("RGBA")
    if args.key:
        sheet = key_out(sheet, args.key.lower().lstrip("#"), args.tol)
    W, H = sheet.size
    cw, ch = W / args.cols, H / args.rows
    cells = []
    for r in range(args.rows):
        for c in range(args.cols):
            box = (round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch))
            cells.append(sheet.crop(box))
    if args.frames:
        cells = cells[: args.frames]

    if args.anchor == "cell":
        # satu kotak gabungan untuk semua sel: posisi relatif tiap frame tetap seperti aslinya
        cw0 = min(c.width for c in cells); ch0 = min(c.height for c in cells)
        cells = [c.crop((0, 0, cw0, ch0)) for c in cells]
        stack = np.max([np.asarray(c)[..., 3] for c in cells], axis=0)
        ys, xs = np.where(stack > 24)
        box = (max(0, xs.min() - args.pad), max(0, ys.min() - args.pad), min(cw0, xs.max() + 1 + args.pad), min(ch0, ys.max() + 1 + args.pad))
        frames = [c.crop(box) for c in cells]
        fw, fh = frames[0].size
        return finish(args, frames, fw, fh)

    if args.anchor == "dark":
        # titik jangkar = pusat piksel gelap (mata) di tiap sel; semua frame digeser ke titik yang sama
        pts = []
        for i, cell in enumerate(cells):
            a = np.asarray(cell).astype(np.float32)
            lum = a[..., :3].mean(-1)
            m = (a[..., 3] > 200) & (lum < 55)
            ys, xs = np.where(m)
            if len(xs) < 4:
                print(f"peringatan: frame {i + 1} tanpa bagian gelap, pakai tengah isi", file=sys.stderr)
                ys, xs = np.where(a[..., 3] > 24)
            pts.append((xs.mean(), ys.mean()))
        ax = min(p[0] for p in pts); ay = min(p[1] for p in pts)
        shifted = []
        cw = max(c.width for c in cells) + 400
        ch = max(c.height for c in cells) + 400  # sel bisa beda 1 px bila lebar gambar tidak habis dibagi
        for cell, (px, py) in zip(cells, pts):
            f = Image.new("RGBA", (cw, ch))
            f.alpha_composite(cell, (round(200 - (px - ax)), round(200 - (py - ay))))
            shifted.append(f)
        stack = np.max([np.asarray(f)[..., 3] for f in shifted], axis=0)
        ys, xs = np.where(stack > 24)
        box = (xs.min() - args.pad, ys.min() - args.pad, xs.max() + 1 + args.pad, ys.max() + 1 + args.pad)
        frames = [f.crop(box) for f in shifted]
        fw, fh = frames[0].size
        return finish(args, frames, fw, fh)

    # pangkas tiap sel ke isinya (abaikan piksel hampir transparan)
    trimmed = []
    for i, cell in enumerate(cells):
        a = np.asarray(cell)[..., 3]
        ys, xs = np.where(a > 24)
        if len(xs) == 0:
            print(f"peringatan: frame {i + 1} kosong", file=sys.stderr)
            trimmed.append(Image.new("RGBA", (1, 1)))
            continue
        trimmed.append(cell.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)))

    fw = max(t.width for t in trimmed) + args.pad * 2
    fh = max(t.height for t in trimmed) + args.pad * 2
    frames = []
    for t in trimmed:
        f = Image.new("RGBA", (fw, fh))
        x = (fw - t.width) // 2
        y = {"bottom": fh - args.pad - t.height, "top": args.pad, "center": (fh - t.height) // 2}[args.anchor]
        f.alpha_composite(t, (x, y))
        frames.append(f)

    return finish(args, frames, fw, fh)


def finish(args, frames, fw, fh) -> int:
    if args.height and args.height != fh:
        s = args.height / fh
        fw, fh = round(fw * s), args.height
        frames = [f.resize((fw, fh), Image.LANCZOS) for f in frames]

    strip = Image.new("RGBA", (fw * len(frames), fh))
    for i, f in enumerate(frames):
        strip.alpha_composite(f, (i * fw, 0))
    strip.save(args.out, "WEBP", quality=args.quality, method=6)
    info = {"src": args.out.replace("public", "", 1), "frames": len(frames), "w": fw, "h": fh}
    print(json.dumps(info))
    print(f'<Sprite src="{info["src"]}" frames={{{info["frames"]}}} w={{{fw}}} h={{{fh}}} />')
    return 0


if __name__ == "__main__":
    sys.exit(main())
