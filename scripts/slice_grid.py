"""Potong lembar ikon ChatGPT (kisi kolom x baris, latar transparan) jadi satu WebP per ikon.

Pemakaian:
  python3 scripts/slice_grid.py lembar.png --cols 4 --rows 3 --out public/ekskul \
      --names pramuka tahsin robotik ... --size 192
  --tight: simpan sesuai kotak objek (untuk public/toys/, ukurannya dicatat di TOYS pada Toy.tsx)

Tiap sel dipotong ke kotak objeknya (alpha > ambang), lalu diletakkan di kanvas persegi
transparan dengan sedikit ruang, supaya semua ikon tampil seukuran di situs.
Komponen kecil yang nyasar dari sel tetangga dibuang (hanya komponen terbesar + yang dekat).
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--cols", type=int, required=True)
    ap.add_argument("--rows", type=int, required=True)
    ap.add_argument("--names", nargs="+", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--size", type=int, default=192)
    ap.add_argument("--pad", type=float, default=0.04)
    ap.add_argument("--quality", type=int, default=90)
    ap.add_argument("--tight", action="store_true", help="simpan sesuai kotak objek (tidak persegi); sisi terpanjang = --size")
    a = ap.parse_args()

    im = Image.open(a.src).convert("RGBA")
    arr = np.array(im)
    alpha = arr[..., 3]
    H, W = alpha.shape
    cw, ch = W / a.cols, H / a.rows
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)

    # Label semua komponen di lembar penuh, lalu tetapkan tiap komponen ke sel tempat pusat massanya.
    mask = alpha > 10
    lab, n = ndimage.label(mask)
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    centers = ndimage.center_of_mass(mask, lab, range(1, n + 1))
    cells: dict[int, list[int]] = {}
    for i, (s, (cy, cx)) in enumerate(zip(sizes, centers), start=1):
        if s < 60:
            continue
        k = int(cy // ch) * a.cols + int(cx // cw)
        cells.setdefault(k, []).append(i)

    for k, name in enumerate(a.names):
        ids = cells.get(k, [])
        if not ids:
            print("kosong:", name)
            continue
        keep = np.isin(lab, ids)
        ys, xs = np.where(keep)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        crop = arr[y0:y1, x0:x1].copy()
        crop[..., 3] = np.where(keep[y0:y1, x0:x1], crop[..., 3], 0)
        h, w = crop.shape[:2]
        if a.tight:
            sc = min(1.0, a.size / max(h, w))
            img = Image.fromarray(crop).resize((max(1, round(w * sc)), max(1, round(h * sc))), Image.LANCZOS)
            p = out / f"{name}.webp"
            img.save(p, "WEBP", quality=a.quality, method=6)
            print(f"{name}: {img.width}x{img.height} -> {p} ({p.stat().st_size // 1024} KB)")
            continue
        side = int(max(h, w) * (1 + a.pad * 2))
        canvas = np.zeros((side, side, 4), np.uint8)
        oy, ox = (side - h) // 2, (side - w) // 2
        canvas[oy:oy + h, ox:ox + w] = crop
        img = Image.fromarray(canvas).resize((a.size, a.size), Image.LANCZOS)
        p = out / f"{name}.webp"
        img.save(p, "WEBP", quality=a.quality, method=6)
        print(f"{name}: {w}x{h} -> {p} ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
