#!/usr/bin/env python3
# Pemeriksa tumpang-tindih: cari mainan/sprite dekorasi yang menutupi teks di 11 ukuran layar (ponsel s.d. desktop lebar,
# termasuk tablet mendatar dan laptop pendek). Jalankan saat server lokal hidup:  python3 scripts/overlap_check.py http://localhost:3000/
# Hasil yang diterima (bukan masalah): awan di belakang medali Catatan perjalanan, gambar kartu Berita di belakang teksnya.
# Cari dekorasi (mainan/sprite aria-hidden) yang menutupi teks, di banyak ukuran layar.
import sys, json
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000/"
VPS = [(360,740),(390,844),(768,1024),(820,1180),(1024,600),(1100,610),(1180,740),(1280,680),(1366,768),(1440,900),(1920,1080)]
JS = r"""
() => {
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05) return false;
    let e = el; while (e) { const c = getComputedStyle(e); if (c.display==='none' || +c.opacity < 0.05) return false; e = e.parentElement; } return true; };
  const out = [];
  const VA = innerWidth * innerHeight;
  for (const sec of document.querySelectorAll('section[id], footer')) {
    const decos = [...sec.querySelectorAll('[aria-hidden="true"] img, [aria-hidden="true"] .sprite, img[alt=""]')]
      .filter(vis).map(el => ({ el, r: el.getBoundingClientRect() }))
      .filter(d => d.r.width > 8 && d.r.height > 8 && d.r.width * d.r.height < 0.4 * VA);
    const texts = [...sec.querySelectorAll('h1,h2,h3,h4,p,li,a,button,label,figcaption,blockquote')]
      .filter(el => !el.closest('[aria-hidden="true"]') && vis(el) && el.innerText && el.innerText.trim().length > 1)
      .map(el => { const rg = document.createRange(); rg.selectNodeContents(el); const rs=[...rg.getClientRects()].filter(q=>q.width>2&&q.height>2); return { el, rs }; });
    for (const d of decos) {
      const a = d.r.width * d.r.height;
      let best = 0, who = '';
      for (const t of texts) {
        if (t.el.contains(d.el) || d.el.contains(t.el)) continue;
        let inter = 0;
        for (const q of t.rs) {
          const w = Math.min(d.r.right, q.right) - Math.max(d.r.left, q.left);
          const h = Math.min(d.r.bottom, q.bottom) - Math.max(d.r.top, q.top);
          if (w > 0 && h > 0) inter += w * h;
        }
        if (inter / a > best) { best = inter / a; who = t.el.innerText.trim().slice(0, 40); }
      }
      if (best > 0.12) {
        const src = decodeURIComponent(d.el.currentSrc || d.el.src || getComputedStyle(d.el).backgroundImage || '');
        const m = src.match(/(toys|sprites|images)\/([\w-]+)/);
        out.push({ sec: sec.id || 'footer', deco: m ? m[2] : src.slice(-40), text: who, cover: Math.round(best * 100) });
      }
    }
  }
  return out;
}
"""
with sync_playwright() as p:
    b = p.chromium.launch()
    allres = {}
    for W, H in VPS:
        ctx = b.new_context(viewport={"width": W, "height": H}, reduced_motion="reduce", has_touch=W < 1024)
        pg = ctx.new_page(); pg.goto(URL, wait_until="networkidle"); pg.wait_for_timeout(500)
        total = pg.evaluate("document.body.scrollHeight"); res = []
        y = 0
        while y < total:
            pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(250)
            for r in pg.evaluate(JS):
                key = (r['sec'], r['deco'], r['text'])
                if key not in {(q['sec'], q['deco'], q['text']) for q in res}: res.append(r)
            y += int(H * 0.8)
        allres[f"{W}x{H}"] = res
        print(f"{W}x{H}: {len(res)}", *[f"\n   {r['sec']:10s} {r['deco']:20s} {r['cover']:3d}% over '{r['text']}'" for r in res])
        ctx.close()
    b.close()
