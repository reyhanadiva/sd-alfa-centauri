import Image from "next/image";
import { BinaryStar } from "./Sky";

// Orrery hero: foto siswa sebagai "planet rumah" di tengah, tiga cincin orbit, enam planet yang berputar pelan,
// dan bintang kembar Alfa Centauri di atasnya. Nama planet hanya tema visual (nama kelas SD tidak ditulis).
// CSS murni (tanpa JS): cincin digambar saat dibuka (.ring-draw), planet mengorbit (.spin) mulai dari sudut --a, diputar balik
// (.spin-rev) supaya arah cahaya di planet tetap. Tanpa gerak (reduce motion), planet diam di sudut --a masing-masing. Pembungkus memberi --depth untuk parallax kursor (PointerSky).

type Planet = {
  name: string;
  ring: 0 | 1 | 2;
  size: string; // persen dari lebar orrery
  dur: number; // detik per putaran
  phase: number; // 0..1 posisi awal di orbit
  look: React.CSSProperties;
  saturn?: boolean;
};

// Gradasi bola: sorot di kiri atas, sisi gelap di kanan bawah. Pita Jupiter dari linear-gradient berlapis.
const sphere = (light: string, base: string, dark: string) =>
  `radial-gradient(circle at 32% 28%, ${light} 0%, ${base} 48%, ${dark} 100%)`;

const PLANETS: Planet[] = [
  { name: "Merkurius", ring: 0, size: "3.4%", dur: 42, phase: 0.08, look: { background: sphere("#e9e4dc", "#a39a8f", "#4b4560") } },
  { name: "Venus", ring: 0, size: "4.6%", dur: 42, phase: 0.58, look: { background: sphere("#fff3cf", "#f2c879", "#8c5a3c") } },
  { name: "Bumi", ring: 1, size: "5.4%", dur: 70, phase: 0.33, look: { background: `radial-gradient(circle at 62% 58%, #3fbf8f 0 18%, transparent 19%), radial-gradient(circle at 30% 40%, #46c79a 0 14%, transparent 15%), ${sphere("#bfe3ff", "#3d86f5", "#18205c")}` } },
  { name: "Mars", ring: 1, size: "4.2%", dur: 70, phase: 0.83, look: { background: sphere("#ffd2c2", "#ff8a6b", "#7a2f3c") } },
  {
    name: "Jupiter", ring: 2, size: "8.4%", dur: 120, phase: 0.18,
    look: {
      background: `radial-gradient(circle at 32% 28%, rgb(255 255 255 / 0.45), transparent 46%), radial-gradient(circle at 70% 75%, rgb(14 20 66 / 0.55), transparent 62%),
        repeating-linear-gradient(170deg, #f3dcbc 0 9%, #d9a57b 9% 15%, #f6e7cf 15% 24%, #c98e68 24% 28%)`,
    },
  },
  { name: "Saturnus", ring: 2, size: "6.8%", dur: 120, phase: 0.68, saturn: true, look: { background: sphere("#fff4d2", "#e9c46a", "#7b5a2e") } },
];

const RINGS = [
  { inset: "17%", dash: false, delay: "0.2s" },
  { inset: "8.5%", dash: true, delay: "0.4s" },
  { inset: "0.5%", dash: false, delay: "0.6s" },
];

export function Orrery({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      {/* Cahaya bintang di belakang */}
      <div aria-hidden className="breathe absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(111_157_255/0.55)_0%,rgb(72_132_254/0.18)_45%,transparent_70%)] blur-2xl" />

      {/* Cincin orbit */}
      <div aria-hidden className="depth absolute inset-0" style={{ "--depth": "-10px" } as React.CSSProperties}>
        {RINGS.map((r, i) => (
          <div key={i} className="absolute" style={{ inset: r.inset }}>
            <svg viewBox="0 0 100 100" className="size-full overflow-visible">
              <circle
                cx="50" cy="50" r="49.7"
                pathLength={1}
                fill="none"
                className={`ring-draw ${r.dash ? "stroke-white/35" : "stroke-white/20"}`}
                strokeWidth={r.dash ? 0.35 : 0.22}
                style={{ "--delay": r.delay } as React.CSSProperties}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Planet rumah: foto siswa */}
      <div className="disc-in absolute inset-[23%] rounded-full p-[1.2%] ring-1 ring-white/25 [background:radial-gradient(circle_at_30%_25%,rgb(164_192_255/0.5),rgb(72_132_254/0.15)_60%,transparent)]">
        <div className="relative size-full overflow-hidden rounded-full shadow-[0_0_0_6px_rgb(14_20_66/0.6),0_30px_80px_-20px_rgb(0_0_0/0.6)]">
          <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 28rem, 60vw" className="object-cover object-[50%_32%]" />
          {/* Sisi malam planet: gelap tipis di kanan bawah supaya foto terasa bulat */}
          <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,transparent_55%,rgb(14_20_66/0.45)_100%)]" />
        </div>
      </div>

      {/* Planet-planet */}
      <div aria-hidden className="depth absolute inset-0" style={{ "--depth": "16px" } as React.CSSProperties}>
        {PLANETS.map((p) => (
          <div
            key={p.name}
            className="spin absolute"
            style={{ inset: RINGS[p.ring].inset, "--dur": `${p.dur}s`, "--a": `${p.phase * 360}deg` } as React.CSSProperties}
          >
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" style={{ width: `calc(${p.size} * 100 / (100 - 2 * ${parseFloat(RINGS[p.ring].inset)}))`, aspectRatio: "1" }}>
              <div className="planet-in size-full" style={{ "--delay": `${0.9 + p.ring * 0.25}s` } as React.CSSProperties}>
                <div className="spin-rev relative size-full" style={{ "--dur": `${p.dur}s`, "--a": `${p.phase * 360}deg` } as React.CSSProperties}>
                  {/* Cincin Saturnus: separuh belakang di bawah bola, separuh depan di atasnya */}
                  {p.saturn && <span className="absolute left-1/2 top-1/2 h-[44%] w-[220%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-[1.5px] border-[#f6dc9a]/55" />}
                  <span className="absolute inset-0 rounded-full shadow-[inset_-3px_-4px_8px_rgb(9_13_48/0.55),0_0_18px_rgb(164_192_255/0.25)]" style={p.look} />
                  {p.saturn && <span className="absolute left-1/2 top-1/2 h-[44%] w-[220%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-[1.5px] border-[#f6dc9a]/90 [mask-image:linear-gradient(to_bottom,transparent_50%,black_50%)]" />}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bintang kembar Alfa Centauri A & B */}
      <div aria-hidden className="depth absolute left-[9%] top-[7%] planet-in" style={{ "--depth": "26px", "--delay": "1.4s" } as React.CSSProperties}>
        <BinaryStar className="size-12 sm:size-16" />
      </div>
    </div>
  );
}
