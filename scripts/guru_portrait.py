"""Foto guru -> potret setengah badan transparan (WebP 480x600, rasio 4:5) yang SERAGAM untuk kartu Guru & staf.

Pakai:
  python3 scripts/guru_portrait.py "foto asli.jpg" public/images/guru/nama-guru.webp
  python3 scripts/guru_portrait.py a.jpg a.webp b.jpg b.webp ...   (banyak foto, model dimuat sekali)
Setelah itu jalankan scripts/guru_data.py supaya foto muncul di situs (atau pakai scripts/guru_batch.py).

Versi 3 (7 Des 2026):
- BINGKAI 4:5 SETENGAH BADAN untuk jendela kartu yang besar. Lebar bingkai = KW x ukuran wajah, garis mata di
  EYE_Y dari atas. Ukuran wajah = jarak antar-mata / jarak mata-mulut (yang lebih besar), dari detektor YuNet.
- PENENGAHAN untuk foto menyamping: titik tengah = campuran tengah wajah, siluet kepala, dan siluet badan.
  Wajah tetap dekat tengah, tetapi kepala+badan tidak lagi tampak "bergeser" ke satu sisi.
- BARANG YANG DIPEGANG TETAP UTUH: pada foto layar hijau, kunci hijau menjadi penentu utama, jadi buku, mainan,
  dan kartu ikut tersimpan. Segmentasi manusia (rembg) hanya membantu: (a) membuang dinding/tepi kain yang
  menyentuh tepi atas/samping dan jauh dari tubuh, (b) membuang lipatan kain hijau yang gelap di luar tubuh,
  (c) membuang pulau yang tidak menyentuh tubuh.
- Foto berlatar dinding biasa: segmentasi, badan diisi utuh dari bahu ke bawah, lalu alpha matting di tepi.
- Warna: sisa hijau dinetralkan hanya pada area pucat (kemeja/kerudung) dan tepi, jadi benda yang memang
  berwarna tidak berubah. Warna tepi dihitung ulang (pymatting) lalu dirambatkan dari bagian dalam (defringe),
  supaya tidak ada pinggiran putih/hijau di rambut.
- Versi 3.1 (8 Des 2026): PENCAHAYAAN DISAMAKAN antar-foto. Kecerahan wajah digeser ke sasaran yang sama (kurva
  gamma pada L), sebagian perbedaan tetap dipertahankan supaya warna kulit asli tidak diseragamkan; rona putih
  digeser sedikit ke rata-rata. Foto berlatar dinding: pita tepi rambut lebih lebar, jadi tidak tampak "dipotong".

Butuh: pip install pillow numpy opencv-python-headless opencv-contrib-python-headless rembg pymatting
Model YuNet (~230 KB) diunduh otomatis dari opencv_zoo (GitHub) ke scripts/.yunet.onnx saat pertama dipakai.
"""
import os
import sys
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
YUNET = ROOT / "scripts" / ".yunet.onnx"
YUNET_URL = "https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx"

OUT_W, OUT_H = 480, 600  # 4:5
WORK_H = 1000            # tinggi resolusi kerja
KW = 5.0                 # lebar bingkai = KW x ukuran wajah
EYE_Y = 0.36             # garis mata dari atas bingkai (ada ruang untuk kerudung)
WIDE = 1.7               # pemotongan latar dikerjakan pada area 1.7x lebih lebar, lalu bingkai digeser ke tengah


# Penyesuaian per foto (kunci = nama file hasil). gr0: ambang "kehijauan" latar; dinaikkan bila orang memegang benda
# hijau yang warnanya dekat dengan kain (benda itu kurang hijau daripada kain, jadi tetap tersimpan).
TUNE: dict[str, dict] = {
    "alia-halima-sadiyah": {"gr0": 64},  # memegang kartu puzzle hijau toska
}


def face_ref(bgr: np.ndarray):
    """(x tengah wajah, y garis mata, ukuran wajah d) dalam koordinat gambar penuh, atau None."""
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
    cx = 0.5 * (f[0] + f[2] / 2) + 0.5 * eye[0]  # kotak wajah lebih stabil saat menoleh
    return cx / sc, eye[1] / sc, d / sc


def crop_rgba(img: Image.Image, box):
    """Potong kotak (bisa keluar batas: diisi transparan)."""
    x0, y0, x1, y1 = (round(v) for v in box)
    out = Image.new("RGBA", (x1 - x0, y1 - y0), (0, 0, 0, 0))
    src = img.crop((max(0, x0), max(0, y0), min(img.width, x1), min(img.height, y1))).convert("RGBA")
    out.paste(src, (max(0, -x0), max(0, -y0)))
    return out


def centroid(a: np.ndarray, x0: int, x1: int) -> float | None:
    x0, x1 = max(0, x0), min(a.shape[1], x1)
    sub = a[:, x0:x1]
    m = sub.sum()
    if m < 1:
        return None
    return float((sub.sum(0) * np.arange(x0, x1)).sum() / m)


def defringe(fg: np.ndarray, a: np.ndarray) -> np.ndarray:
    """Tepi (alpha < 0.95) diberi warna yang dirambatkan dari bagian dalam yang padat, supaya tidak ada pinggiran
    putih/abu dari dinding atau kain di sekitar rambut dan bahu."""
    core = (a > 0.95).astype(np.float32)
    col = np.zeros_like(fg)
    for k in (5, 11, 23):
        w = cv2.GaussianBlur(core, (0, 0), k)
        c = cv2.GaussianBlur(fg * core[..., None], (0, 0), k) / np.maximum(w, 1e-4)[..., None]
        fill = (col.sum(2) == 0) & (w > 0.02)
        col[fill] = c[fill]
    t = np.clip((0.95 - a) / 0.6, 0, 1)[..., None] * (col.sum(2) > 0)[..., None]
    return fg * (1 - t) + col * t


FACE_L = 62.0   # kecerahan wajah sasaran (L, 0-100)
KEEP = 0.35     # sisa perbedaan yang dipertahankan (warna kulit asli tetap berbeda; hanya pencahayaan yang disamakan)
FACE_AB = (19.0, 27.0)


def even_light(fg: np.ndarray, a: np.ndarray, eye_row: int, cx: int, dpx: float) -> np.ndarray:
    """Menyamakan pencahayaan antar-foto: kecerahan wajah digeser ke FACE_L (dengan kurva gamma pada L, jadi
    bayangan & sorotan tetap alami) dan rona putih digeser 30% ke rata-rata."""
    rgb8 = np.clip(fg, 0, 255).astype(np.uint8)
    lab = cv2.cvtColor(rgb8, cv2.COLOR_RGB2LAB).astype(np.float32)
    y0, y1 = max(0, eye_row - round(0.4 * dpx)), eye_row + round(1.15 * dpx)
    x0, x1 = max(0, cx - round(0.62 * dpx)), cx + round(0.62 * dpx)
    m = a[y0:y1, x0:x1] > 0.95
    if m.sum() < 200:
        return fg
    L = lab[..., 0] * 100 / 255
    face = L[y0:y1, x0:x1][m]
    cur = float(np.median(face))
    tgt = FACE_L + KEEP * (cur - FACE_L)
    g = float(np.clip(np.log(tgt / 100) / np.log(max(cur, 1) / 100), 0.6, 1.4))
    L2 = 100 * np.power(np.clip(L / 100, 0, 1), g)
    lab[..., 0] = L2 * 255 / 100
    for i, t in ((1, FACE_AB[0]), (2, FACE_AB[1])):
        cur_c = float(np.median(lab[..., i][y0:y1, x0:x1][m])) - 128
        lab[..., i] = lab[..., i] + 0.3 * (t - cur_c)
    out = cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB).astype(np.float32)
    return out


def portrait(src: str, dst: str, session) -> str:
    from pymatting import estimate_alpha_cf, estimate_foreground_ml
    from rembg import remove

    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    ref = face_ref(cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR))
    if ref is None:
        raise SystemExit(f"wajah tidak terdeteksi: {src}")
    fx, ey, d = ref
    W = KW * d
    H = W * OUT_H / OUT_W
    box = (fx - WIDE * W / 2, ey - EYE_Y * H, fx + WIDE * W / 2, ey + (1 - EYE_Y) * H)
    wh = WORK_H
    wp = round(wh * OUT_W / OUT_H)  # lebar bingkai akhir (px kerja)
    ww = round(wp * WIDE)
    tile = crop_rgba(im, box).resize((ww, wh), Image.LANCZOS)
    inside = np.asarray(tile)[..., 3].astype(np.float32) / 255  # 0 = di luar foto asli
    rgb = np.asarray(tile.convert("RGB")).astype(np.float32)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    hsv = cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32) / 255
    sat = hsv[..., 1]
    eye_row = round(EYE_Y * wh)
    dpx = wp / KW  # ukuran wajah dalam px kerja

    gr = g - np.maximum(r, b)
    green = ((gr > 40) & (inside > 0.5)).sum() > 0.08 * max(1, (inside > 0.5).sum())
    seg = np.asarray(remove(tile.convert("RGB"), session=session, only_mask=True)).astype(np.float32) / 255
    guide = (rgb / 255).astype(np.float32)
    seg = np.clip((cv2.ximgproc.guidedFilter(guide, seg, 8, 1e-3) - 0.1) / 0.8, 0, 1)
    person = seg > 0.5

    if green:
        # 1) kunci hijau = penentu utama (barang yang dipegang ikut tersimpan)
        gr0 = TUNE.get(Path(dst).stem, {}).get("gr0", 16)
        bg_gr = np.clip((gr - gr0) / 42, 0, 1)
        # lipatan kain hijau yang gelap: dikenali dari rasio hijau, hanya di luar tubuh
        ratio = gr / np.maximum(g, 1)
        bg_ratio = np.clip((ratio - 0.22) / 0.18, 0, 1) * (g > 20)
        core = cv2.GaussianBlur(seg, (0, 0), 3)
        bg = bg_gr + (1 - core) * np.maximum(0, bg_ratio - bg_gr)
        # hanya warna kain itu sendiri (rona sangat seragam) yang dibuang: buku/benda hijau-kekuningan tetap ada.
        # Di pita tepi tubuh tidak dibatasi, supaya campuran kerudung+kain tetap bersih.
        hue = hsv[..., 0] * 180
        h0 = float(np.median(hue[(gr > 40) & (inside > 0.5)]))
        # lebar gerbang rona mengikuti keseragaman kain: kain sangat seragam -> gerbang sempit, jadi benda
        # kehijauan yang dipegang (kartu/mainan hijau toska) tidak ikut terhapus; kain belang -> gerbang lebar (8/10)
        spread = float(np.percentile(np.abs(hue[(gr > 40) & (inside > 0.5)] - h0), 99))
        tol = min(8.0, max(3.0, spread + 2))
        fall = min(10.0, max(5.0, spread + 4))
        hue_w = np.clip(1 - (np.abs(hue - h0) - tol) / fall, 0, 1)
        if os.environ.get("GURU_DEBUG"):
            print(f"  rona kain {h0:.0f}, sebaran p99 {spread:.1f} -> gerbang {tol:.1f}/{fall:.1f}", flush=True)
        band = cv2.dilate(person.astype(np.uint8), np.ones((13, 13), np.uint8)) - cv2.erode(
            person.astype(np.uint8), np.ones((13, 13), np.uint8)
        )
        hue_w = np.maximum(hue_w, cv2.GaussianBlur(band.astype(np.float32), (0, 0), 3))
        alpha = 1 - bg * hue_w
        # 2) buang potongan latar bukan-hijau (dinding, tepi kain) yang jauh dari tubuh dan menyentuh tepi
        near = cv2.dilate(person.astype(np.uint8), np.ones((41, 41), np.uint8)) > 0
        cand = ((alpha > 0.5) & ~near & (inside > 0.5)).astype(np.uint8)
        n, lab, stats, _ = cv2.connectedComponentsWithStats(cand)
        wall = np.zeros(alpha.shape, np.float32)
        up = round(0.6 * wh)  # dinding ada di sekitar kepala; lengan/barang menyentuh tepi di bawah
        for k in range(1, n):
            comp = lab == k
            touches = comp[0].any() or comp[:up, 0].any() or comp[:up, -1].any()
            colorful = (sat[comp] > 0.3).mean()  # barang (mainan, buku) berwarna; dinding pucat
            if touches and colorful < 0.15:
                wall[comp] = 1
        if wall.any():
            wall = cv2.GaussianBlur(cv2.dilate(wall, np.ones((7, 7), np.uint8)), (0, 0), 2)
            alpha *= 1 - wall
    else:
        # latar dinding: badan diisi utuh dari bahu ke bawah, lalu matting closed-form di pita tepi
        m = person.astype(np.uint8)
        for y in range(min(wh, eye_row + round(1.7 * dpx)), wh):
            xs = np.flatnonzero(m[y])
            if len(xs):
                m[y, xs[0] : xs[-1] + 1] = 1
        sure_fg = cv2.erode(m, np.ones((13, 13), np.uint8))
        sure_bg = cv2.erode(1 - m, np.ones((13, 13), np.uint8))
        # rambut/kepala: pita "belum pasti" lebih lebar supaya helai rambut mendapat transparansi halus,
        # bukan garis potong yang keras
        head = np.zeros_like(m)
        head[: eye_row + round(0.6 * dpx)] = 1
        wide_fg = cv2.erode(m, np.ones((31, 31), np.uint8))
        wide_bg = cv2.erode(1 - m, np.ones((25, 25), np.uint8))
        sure_fg = np.where(head > 0, wide_fg, sure_fg)
        sure_bg = np.where(head > 0, wide_bg, sure_bg)
        tri = np.full(m.shape, 0.5)
        tri[sure_fg > 0] = 1.0
        tri[sure_bg > 0] = 0.0
        alpha = estimate_alpha_cf(guide.astype(np.float64), tri).astype(np.float32)

    alpha *= inside
    # 3) simpan hanya bagian yang menyentuh tubuh (orang + barang yang dipegang), buang pulau sisa latar
    n, lab, stats, _ = cv2.connectedComponentsWithStats((alpha > 0.5).astype(np.uint8))
    if n > 1:
        touch = np.unique(lab[person & (lab > 0)])
        if not len(touch):
            touch = [1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))]
        keep = np.isin(lab, touch)
        body = cv2.dilate(keep.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32)
        alpha *= cv2.GaussianBlur(body, (0, 0), 2)
    alpha = np.clip((alpha - 0.04) / 0.96, 0, 1)

    # 4) netralkan sisa hijau di area pucat dan di tepi; benda berwarna tidak disentuh
    if green:
        edge = cv2.dilate(((alpha > 0.02) & (alpha < 0.98)).astype(np.uint8), np.ones((7, 7), np.uint8))
        wgt = np.maximum(np.clip((0.35 - sat) / 0.2, 0, 1), edge.astype(np.float32))
        g = g - (g - np.minimum(g, np.maximum(r, b) + 6)) * wgt
        rgb = np.dstack([r, g, b])

    # 5) geser bingkai: campuran tengah wajah, siluet kepala, siluet badan
    fxw = ww / 2
    head = alpha[: eye_row + round(1.3 * dpx)]
    torso = alpha[eye_row + round(2.2 * dpx) :]
    hc = centroid(head, round(fxw - 0.75 * wp), round(fxw + 0.75 * wp)) or fxw
    tc = centroid(torso, round(fxw - 0.9 * wp), round(fxw + 0.9 * wp)) or fxw
    cx = 0.45 * fxw + 0.35 * hc + 0.2 * tc
    cx = min(max(cx, fxw - 0.12 * wp), fxw + 0.12 * wp)
    x0 = int(round(min(max(cx - wp / 2, 0), ww - wp)))

    a = alpha[:, x0 : x0 + wp]
    fg = estimate_foreground_ml(rgb[:, x0 : x0 + wp].astype(np.float64) / 255, a.astype(np.float64)) * 255
    fg = defringe(fg.astype(np.float32), a)
    fg = even_light(fg, a, eye_row, round(fxw - x0), dpx)
    out = np.dstack([np.clip(fg, 0, 255), a * 255]).astype(np.uint8)
    Image.fromarray(out, "RGBA").resize((OUT_W, OUT_H), Image.LANCZOS).save(dst, "WEBP", quality=86, method=6)
    shift = (x0 + wp / 2 - fxw) / wp
    return f"ok {'hijau' if green else 'dinding'} d={d:.0f}px geser={shift:+.2f} -> {dst}"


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
