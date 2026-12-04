"""Gambar pratinjau tautan (Open Graph, 1200x630) untuk WhatsApp/Facebook/X, ID dan EN.

Pakai:  python3 scripts/og_image.py
Hasil:  src/app/(id)/opengraph-image.jpg dan src/app/en/opengraph-image.jpg
Butuh:  pip install playwright pillow && playwright install chromium (font & mainan diambil dari repo).
Ubah teks di kamus T di bawah. Gambar memakai aset mainan public/toys/ dan logo public/images/.
"""
import sys
from playwright.sync_api import sync_playwright
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T={
 "id":dict(h="Taqwa, Cerdas,<br>Kreatif", sub="Sekolah dasar inklusif di Bandung", chips=['Terakreditasi <b class="a">A</b>','Sejak 2009','Program inklusi LSSC']),
 "en":dict(h="Taqwa, Cerdas,<br>Kreatif", sub="An inclusive elementary school in Bandung", chips=['Accredited <b class="a">A</b>','Since 2009','LSSC inclusion program']),
}
def html(t):
    chips="".join(f'<span class="chip">{c}</span>' for c in t["chips"])
    return f"""<!doctype html><html><head><style>
@font-face{{font-family:Rubik;src:url(file://{R}/node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2);font-weight:300 900}}
@font-face{{font-family:Poppins;src:url(file://{R}/node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2);font-weight:600}}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Poppins;
background:radial-gradient(circle at 80% 26%,rgba(255,244,196,.95) 0,rgba(255,232,150,.55) 9%,rgba(255,255,255,0) 30%),linear-gradient(180deg,#3ba7ee 0%,#48b9f2 38%,#8fd3fb 72%,#cdeeff 100%)}}
.burst{{position:absolute;left:960px;top:164px;width:1400px;height:1400px;margin:-700px;border-radius:50%;
background:repeating-conic-gradient(rgba(255,255,255,.13) 0 6deg,rgba(255,255,255,0) 6deg 18deg);-webkit-mask:radial-gradient(circle,#000 0,#000 30%,transparent 62%)}}
.logo{{position:absolute;left:62px;top:48px;padding:12px 28px 12px 18px;background:rgba(255,255,255,.94);border-radius:999px;box-shadow:0 6px 0 rgba(20,80,150,.18)}}.logo img{{display:block;height:58px;width:auto}}
h1{{position:absolute;left:68px;top:162px;font-family:Rubik;font-weight:900;font-size:98px;line-height:.98;letter-spacing:-2.5px;color:#1c2671;
text-shadow:0 5px 0 rgba(255,255,255,.75)}}
.sub{{position:absolute;left:74px;top:390px;font-size:31px;color:#1c2671}}
.chips{{position:absolute;left:72px;top:456px;display:flex;gap:12px}}
.chip{{background:rgba(255,255,255,.92);color:#1c2671;font-size:23px;padding:9px 20px;border-radius:999px;box-shadow:0 5px 0 rgba(20,80,150,.18)}}
.a{{color:#ef3b36;font-family:Rubik;font-weight:900}}
.t{{position:absolute;filter:drop-shadow(0 14px 18px rgba(20,70,140,.28))}}
.cloud{{position:absolute;filter:drop-shadow(0 6px 10px rgba(30,90,160,.15))}}
.bank{{position:absolute;left:-40px;right:-40px;bottom:-70px;height:150px;background:
radial-gradient(90px 70px at 6% 50%,#fff 98%,transparent),radial-gradient(130px 95px at 19% 62%,#fff 98%,transparent),
radial-gradient(110px 80px at 33% 58%,#fff 98%,transparent),radial-gradient(150px 100px at 49% 70%,#fff 98%,transparent),
radial-gradient(120px 90px at 64% 56%,#fff 98%,transparent),radial-gradient(150px 105px at 80% 66%,#fff 98%,transparent),
radial-gradient(110px 85px at 95% 52%,#fff 98%,transparent),linear-gradient(#fff,#fff) bottom/100% 45% no-repeat}}
</style></head><body>
<div class="burst"></div>
<img class="cloud" src="file://{R}/public/toys/cloud.webp" style="left:620px;top:40px;width:150px;opacity:.95">
<img class="cloud" src="file://{R}/public/toys/cloud.webp" style="left:1040px;top:420px;width:190px">
<img class="t" src="file://{R}/public/toys/planet-orange.webp" style="left:1000px;top:40px;width:190px;transform:rotate(-10deg)">
<img class="t" src="file://{R}/public/toys/star.webp" style="left:1110px;top:250px;width:64px;transform:rotate(14deg)">
<img class="t" src="file://{R}/public/toys/rocket-hero.webp" style="left:845px;top:78px;width:250px;transform:rotate(18deg)">
<div class="bank"></div>
<div class="logo"><img src="file://{R}/public/images/logo-horizontal.png"></div>
<h1>{t["h"]}</h1>
<p class="sub">{t["sub"]}</p>
<div class="chips">{chips}</div>
</body></html>"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for lang,t in T.items():
        open(f"/tmp/og-og-{lang}.html","w").write(html(t))
        pg=b.new_page(viewport={"width":1200,"height":630})
        pg.goto(f"file:///tmp/og-og-{lang}.html"); pg.wait_for_timeout(800)
        pg.screenshot(path=f"/tmp/og-og-{lang}.png")
    b.close()
from PIL import Image
for lang, dst in (("id", "src/app/(id)/opengraph-image.jpg"), ("en", "src/app/en/opengraph-image.jpg")):
    Image.open(f"/tmp/og-og-{lang}.png").convert("RGB").save(os.path.join(R, dst), quality=86, optimize=True, progressive=True)
    print("ok", dst)
