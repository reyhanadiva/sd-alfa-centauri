"""Foto guru -> potret kepala-bahu transparan (WebP persegi 480 px) yang SERAGAM untuk kartu Guru & staf.

Pakai:
  python3 scripts/guru_portrait.py "foto asli.jpg" public/images/guru/nama-guru.webp
  python3 scripts/guru_portrait.py a.jpg a.webp b.jpg b.webp ...   (banyak foto, model dimuat sekali)
Setelah itu jalankan scripts/guru_data.py supaya foto muncul di situs (atau pakai scripts/guru_batch.py).

Versi 2 (Des 2026):
- BINGKAI SERAGAM dari titik mata (detektor YuNet OpenCV): ukuran = jarak antar-mata / jarak mata-mulut
  (yang lebih besar, supaya kepala yang agak menoleh tidak ter-zoom berlebihan); garis mata di EYE_Y dari atas,
  wajah di tengah horizontal. Hasilnya: semua wajah sama besar dan sama tinggi di helm.
- LATAR BERSIH: kunci hijau DIGABUNG segmentasi manusia (rembg u2net_human_seg). Jadi dinding putih di luar
  kain hijau ikut terbuang, bukan hanya warna hijau. Foto berlatar dinding biasa juga bisa.
- TEPI BERSIH: guided filter mengikuti rambut/kerudung, sisa hijau dinetralkan, warna tepi dihitung ulang
  (pymatting) supaya tidak ada garis putih/hijau di pinggir. Foto berlatar dinding: tepinya dihitung dengan
  alpha matting closed-form di pita sepanjang tepi tubuh.
- Bila wajah tidak terdeteksi, skrip berhenti dengan pesan (lebih baik daripada bingkai acak).

Butuh: pip install pillow numpy opencv-python-headless rembg pymatting
Model YuNet (~230 KB) diunduh otomatis dari opencv_zoo (GitHub) ke scripts/.yunet.onnx saat pertama dipakai.
"""
import sys
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
YUNET = ROOT / "scripts" / ".yunet.onnx"
YUNET_URL = "https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx"

OUT = 480      # ukuran akhir (px)
WORK = 1024    # resolusi kerja untuk pemotongan latar
K = 6.8        # sisi bingkai = K x ukuran wajah (jarak mata); cukup ruang di atas kepala/kerudung
EYE_Y = 0.42   # garis mata dari atas bingkai (0 = atas, 1 = bawah); wajah di atas tengah


def face_ref(bgr: np.ndarray):
    """(x tengah mata, y tengah mata, ukuran wajah d) dalam koordinat gambar penuh, atau None."""
    if not YUNET.exists():
        urllib.request.urlretrieve(YUNET_URL, YUNET)
    h, w = bgr.shape[:2]
    sc = 1280 / max(h, w)
    small = cv2.resize(bgr, (round(w * sc), round(h * sc)), interpolation=cv2.INTER_AREA)
    det = cv2.FaceDetectorYN.create(str(YUNET), "", (small.shape[1], small.shape[0]), 0.6, 0.3, 5000)
    _, faces = det.detect(small)
    if faces is None or not len(faces):
        return None
    f = max(faces, key=lambda f: f[2] * f[3])
    re, le = np.array(f[4:6]), np.array(f[6:8])
    mouth = (np.array(f[10:12]) + np.array(f[12:14])) / 2
    eye = (re + le) / 2
    d = max(np.linalg.norm(le - re), np.linalg.norm(mouth - eye) / 1.08)
    return eye[0] / sc, eye[1] / sc, d / sc


def crop_rgba(img: Image.Image, box):
    """Potong kotak (bisa keluar batas: diisi transparan)."""
    x0, y0, x1, y1 = (round(v) for v in box)
    out = Image.new("RGBA", (x1 - x0, y1 - y0), (0, 0, 0, 0))
    src = img.crop((max(0, x0), max(0, y0), min(img.width, x1), min(img.height, y1))).convert("RGBA")
    out.paste(src, (max(0, -x0), max(0, -y0)))
    return out


def portrait(src: str, dst: str, session) -> str:
    from pymatting import estimate_foreground_ml
    from rembg import remove

    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    bgr = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR)
    ref = face_ref(bgr)
    if ref is None:
        raise SystemExit(f"wajah tidak terdeteksi: {src}")
    ex, ey, d = ref
    S = K * d
    box = (ex - S / 2, ey - EYE_Y * S, ex + S / 2, ey + (1 - EYE_Y) * S)
    tile = crop_rgba(im, box).resize((WORK, WORK), Image.LANCZOS)
    inside = np.asarray(tile)[..., 3].astype(np.float32) / 255  # 0 = di luar foto asli
    rgb = np.asarray(tile.convert("RGB")).astype(np.float32)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]

    # 1) kunci hijau: seberapa jauh G di atas R dan B
    gr = g - np.maximum(r, b)
    green = (gr > 40).mean() > 0.12
    key = np.clip(1 - (gr - 16) / (58 - 16), 0, 1) if green else np.ones_like(g)

    # 2) segmentasi manusia, tepi dihaluskan mengikuti gambar (guided filter)
    m = np.asarray(remove(tile.convert("RGB"), session=session, only_mask=True)).astype(np.float32) / 255
    guide = rgb / 255
    m = cv2.ximgproc.guidedFilter(guide.astype(np.float32), m, 8, 1e-3)
    m = np.clip((m - 0.1) / 0.8, 0, 1)
    if green:
        # tepi detail (rambut/kerudung) dari kunci hijau; dinding putih/benda lain dibuang oleh segmentasi
        loose = cv2.GaussianBlur(cv2.dilate(m, np.ones((15, 15), np.uint8)), (0, 0), 4)
        alpha = np.minimum(key, loose)
    else:
        # latar dinding: matting closed-form di pita tipis sepanjang tepi tubuh (rambut tidak bergaris putih)
        from pymatting import estimate_alpha_cf
        sure_fg = cv2.erode((m > 0.9).astype(np.uint8), np.ones((13, 13), np.uint8))
        sure_bg = cv2.erode((m < 0.1).astype(np.uint8), np.ones((13, 13), np.uint8))
        tri = np.full(m.shape, 0.5)
        tri[sure_fg > 0] = 1.0
        tri[sure_bg > 0] = 0.0
        alpha = estimate_alpha_cf(guide.astype(np.float64), tri).astype(np.float32)
    alpha *= inside
    # hanya pertahankan bagian yang menyatu dengan orang (buang pulau kecil sisa latar)
    n, lab, stats, _ = cv2.connectedComponentsWithStats((alpha > 0.5).astype(np.uint8))
    if n > 1:
        keep = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        body = cv2.dilate((lab == keep).astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32)
        alpha *= cv2.GaussianBlur(body, (0, 0), 2)
    alpha = np.clip((alpha - 0.05) / 0.95, 0, 1)

    # 3) netralkan sisa hijau, lalu hitung ulang warna tepi (tanpa garis putih/hijau)
    if green:
        g = np.minimum(g, np.maximum(r, b) + 6)
        rgb = np.dstack([r, g, b])
    fg = estimate_foreground_ml(rgb.astype(np.float64) / 255, alpha.astype(np.float64)) * 255
    out = np.dstack([np.clip(fg, 0, 255), alpha * 255]).astype(np.uint8)
    Image.fromarray(out, "RGBA").resize((OUT, OUT), Image.LANCZOS).save(dst, "WEBP", quality=88, method=6)
    return f"ok {'hijau+seg' if green else 'seg'} d={d:.0f}px -> {dst}"


def main():
    args = sys.argv[1:]
    if not args or len(args) % 2:
        raise SystemExit(__doc__)
    from rembg import new_session

    session = new_session("u2net_human_seg")
    for src, dst in zip(args[::2], args[1::2]):
        try:
            print(portrait(src, dst, session), flush=True)
        except SystemExit as e:
            print("GAGAL", e, flush=True)


if __name__ == "__main__":
    main()
