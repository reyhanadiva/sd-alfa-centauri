"""Potong foto guru berlatar layar hijau -> potret kepala-bahu transparan (WebP persegi 480 px) untuk kartu Guru & staf.

Pakai:  python3 scripts/guru_portrait.py "foto asli.jpg" public/images/guru/nama-guru.webp
Lalu isi `photo: "/images/guru/nama-guru.webp"` pada orangnya di src/content/id.ts.

- Latar hijau dihapus (tepi halus, rona hijau di kerudung/rambut dibuang), rotasi EXIF diikuti.
- Foto berlatar BUKAN hijau (mis. dinding putih) dikenali otomatis: dipotong dengan model rembg
  (u2net_human_seg), tepi dihaluskan guided filter, warna tepi dibersihkan pymatting (tanpa lingkaran putih).
  Butuh tambahan: pip install rembg pymatting.
- Bingkai mengikuti wajah (detektor wajah OpenCV) supaya ukuran wajah seragam antarkartu; bila wajah
  tidak terdeteksi, bingkai diambil dari puncak siluet.
- Butuh: pip install pillow numpy scipy opencv-python-headless. Model wajah (haar_face.xml) diunduh otomatis
  dari repositori OpenCV di GitHub saat pertama dipakai.
"""
import sys, numpy as np, cv2
from PIL import Image, ImageOps
from scipy import ndimage as ndi

src, out = sys.argv[1], sys.argv[2]
im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
im.thumbnail((1600, 1600))
a = np.asarray(im).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
# "kehijauan": seberapa jauh G di atas R dan B
gr = g - np.maximum(r, b)
green = (gr > 40).mean() > 0.15
alpha = np.clip(1 - (gr - 18) / (60 - 18), 0, 1)
if not green:
    # Latar biasa: segmentasi manusia, lalu haluskan tepi mengikuti gambar asli
    from rembg import new_session, remove
    small = im.copy(); small.thumbnail((1024, 1024))
    m = np.asarray(remove(small, session=new_session("u2net_human_seg"), only_mask=True)).astype(np.float32) / 255
    m = cv2.resize(m, (im.width, im.height), interpolation=cv2.INTER_LINEAR)
    guide = np.asarray(im).astype(np.float32) / 255
    m = cv2.ximgproc.guidedFilter(guide, m, 6, 1e-3)
    alpha = np.clip((m - 0.08) / 0.84, 0, 1)
    gr = np.zeros_like(gr)  # tidak ada tumpahan hijau
# bersihkan: komponen terbesar saja, isi lubang
fg = alpha > 0.5
lab, n = ndi.label(fg)
if n:
    sizes = ndi.sum(fg, lab, range(1, n + 1))
    keep = lab == (1 + int(np.argmax(sizes)))
    keep = ndi.binary_fill_holes(keep)
    alpha = np.where(keep, np.maximum(alpha, ndi.binary_erosion(keep, iterations=3) * 1.0), alpha * ndi.binary_dilation(keep, iterations=2))
alpha = cv2.GaussianBlur(alpha, (0, 0), 0.8)
# buang tumpahan hijau di tepi/kerudung putih
spill = np.clip(gr, 0, None) * (alpha > 0.02)
g2 = g - spill * 0.9
rgb = np.dstack([r, np.minimum(g2, g), b])
if not green:
    # warna tepi tanpa sisa dinding (cegah lingkaran putih di rambut/bahu)
    from pymatting import estimate_foreground_ml
    rgb = estimate_foreground_ml(np.asarray(im).astype(np.float64) / 255, alpha.astype(np.float64)) * 255

# bingkai kepala-bahu: dari wajah (detektor Haar) agar ukuran wajah seragam; cadangan dari siluet
H, W = alpha.shape
ys, xs = np.where(alpha > 0.5)
top, bot = ys.min(), ys.max()
hs = bot - top
import os
xml = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".haar_face.xml")
if not os.path.exists(xml):
    import urllib.request
    urllib.request.urlretrieve("https://raw.githubusercontent.com/opencv/opencv/4.x/data/haarcascades/haarcascade_frontalface_default.xml", xml)
casc = cv2.CascadeClassifier(xml)
gray = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2GRAY)
faces = [f for f in casc.detectMultiScale(gray, 1.08, 5, minSize=(50, 50)) if alpha[int(f[1] + f[3] / 2), int(f[0] + f[2] / 2)] > 0.5]
if faces:
    x, y, w, h = max(faces, key=lambda f: f[2] * f[3])
    s = w * 2.7
    cx = x + w / 2
    cy = y + h * 0.5 + s * 0.13
else:
    band = ys < top + hs * 0.12
    cx = xs[band].mean()
    s = hs * 0.46
    cy = top - hs * 0.05 + s / 2
x0, y0 = int(cx - s / 2), int(cy - s / 2)
rgba = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype(np.uint8)
canvas = Image.new("RGBA", (int(s), int(s)))
crop = Image.fromarray(rgba, "RGBA").crop((x0, y0, x0 + int(s), y0 + int(s)))
canvas.alpha_composite(crop)
canvas.resize((480, 480), Image.LANCZOS).save(out, "WEBP", quality=86, method=6)
print("ok", "hijau" if green else "rembg", "face" if faces else "siluet", "->", out)
