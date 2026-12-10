// Prediksi posisi burung yang terbang dengan animasi CSS `translate` (hero: .bird-fly, footer: .glide),
// supaya roket hanya diluncurkan saat lintasannya tidak akan menabrak burung.
// Keyframe di sini harus sama dengan @keyframes di globals.css.

type Key = [offset: number, xVw: number, y: number, yUnit: "vh" | "px"];
const KEYS: Record<string, Key[]> = {
  "bird-fly": [[0, -14, 2, "vh"], [1, 46, -6, "vh"]],
  glide: [[0, -10, 10, "px"], [0.5, 50, -8, "px"], [1, 108, 6, "px"]],
};

const at = (keys: Key[], p: number) => {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
  const [o0, x0, y0, u] = keys[i];
  const [o1, x1, y1] = keys[i + 1];
  const f = (p - o0) / (o1 - o0 || 1);
  const yv = u === "vh" ? window.innerHeight / 100 : 1;
  return { x: ((x0 + (x1 - x0) * f) * window.innerWidth) / 100, y: (y0 + (y1 - y0) * f) * yv };
};

export type Box = { l: number; t: number; r: number; b: number };
/** Fungsi yang memberi kotak burung (koordinat layar) `s` detik dari sekarang, atau null bila burung tidak tampil. */
export type BirdPredictor = (s: number) => Box | null;

export function predictBird(el: Element | null | undefined): BirdPredictor | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null; // disembunyikan (display: none)
  const still: BirdPredictor = () => ({ l: rect.left, t: rect.top, r: rect.right, b: rect.bottom });
  if (typeof el.getAnimations !== "function") return still;
  const anim = el.getAnimations().find((a) => "animationName" in a && (a as CSSAnimation).animationName in KEYS) as
    | CSSAnimation
    | undefined;
  const timing = anim?.effect?.getComputedTiming();
  if (!anim || !timing || typeof timing.progress !== "number" || anim.playState !== "running") return still;
  const keys = KEYS[anim.animationName];
  const dur = Number(timing.duration) / 1000;
  if (!(dur > 0)) return still;
  const p = timing.progress;
  const now = at(keys, p);
  return (s) => {
    const q = (((p + s / dur) % 1) + 1) % 1;
    const n = at(keys, q);
    const dx = n.x - now.x, dy = n.y - now.y;
    return { l: rect.left + dx, t: rect.top + dy, r: rect.right + dx, b: rect.bottom + dy };
  };
}

/**
 * Apakah lintasan roket mengenai burung? `samples` = titik pusat roket (koordinat layar) pada detik ke-`s` sejak peluncuran.
 * Selain posisi pada saat yang sama, dicek juga posisi burung sampai 1 dtk sesudahnya (burung tidak menembus jejak asap).
 * `pad` = jari-jari roket + jarak aman.
 */
export function hitsBirds(birds: (BirdPredictor | null)[], samples: { s: number; x: number; y: number }[], pad: number) {
  for (const bird of birds) {
    if (!bird) continue;
    for (const { s, x, y } of samples) {
      for (const lag of [0, 0.5, 1]) {
        const bx = bird(s + lag);
        if (!bx) continue;
        const m = lag ? pad * 0.75 : pad;
        if (x > bx.l - m && x < bx.r + m && y > bx.t - m && y < bx.b + m) return true;
      }
    }
  }
  return false;
}
