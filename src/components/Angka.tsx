import { yearsActive } from "@/lib/site";
import { CountUp } from "./CountUp";
import { getT, type Lang } from "@/lib/i18n";

// Angka sekolah, menempel di bawah "Mengapa memilih". `n: null` = belum ada data: tidak ditampilkan.
// Kolom menyesuaikan jumlah angka yang terisi.
// TODO(data real): isi jumlah siswa, guru, dan alumni dari sekolah; hanya tahun melayani yang sudah pasti (sejak 2009).
const nums: (number | null)[] = [yearsActive, null, null, null];

export function Angka({ lang }: { lang: Lang }) {
  const { stats } = getT(lang);
  const items = stats.labels
    .map((label, i) => ({ n: nums[i], label }))
    .filter((it): it is { n: number; label: string } => it.n !== null);
  if (items.length === 0) return null;
  return (
    <ul aria-label={stats.aria} className="mt-10 grid grid-cols-[repeat(var(--m),minmax(0,1fr))] gap-y-8 border-t border-navy-900/10 pt-8 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-y-0" style={{ "--n": items.length, "--m": Math.min(items.length, 2) } as React.CSSProperties}>
      {items.map((it, i) => (
        <li key={it.label} className={`reveal px-3 text-center lg:px-6 ${i > 0 ? "lg:border-l lg:border-navy-900/10" : ""}`}>
          <p className="font-display text-[2.8rem] font-semibold leading-none tracking-[-0.04em] text-brand-600 sm:text-[3.4rem]">
            <CountUp to={it.n} suffix="+" />
          </p>
          <p className="mt-2 text-[14px] leading-snug text-navy-700">{it.label}</p>
        </li>
      ))}
    </ul>
  );
}
