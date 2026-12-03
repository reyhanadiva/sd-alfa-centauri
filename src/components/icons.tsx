import {
  BookHeart, BookImage, BookMarked, GraduationCap, BookOpenText, CarFront, Cctv, ShieldCheck, ShieldHalf, Stethoscope, Bot, Brain, Calculator, Compass, Gem, Goal,
  HandFist, HeartPulse, Lightbulb, Medal, MoonStar, Palette, PartyPopper, PersonStanding, Presentation,
  Puzzle, Rocket, Scale, Shirt, Sparkles, Sun, Target, Tent, Trophy, UserRound, Users, Waves,
} from "lucide-react";

type IconProps = { size?: number; className?: string; "aria-hidden"?: boolean };

// Kok badminton (lucide belum punya): gaya garis yang sama dengan ikon lucide.
function Shuttle({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M9.5 14.5 4 9l1.5-5.5L11 2l5.5 5.5" />
      <path d="M5.5 3.5 12 10M11 2l3 6.5M4 9l6.5 3" />
      <circle cx="16.5" cy="16.5" r="4" />
      <path d="m13.7 13.7-2.2-2.2" />
    </svg>
  );
}

// Nama ikon di data (content/*.ts) → komponen. Satu tempat supaya data tetap berupa teks biasa.
const map: Record<string, (p: IconProps) => React.ReactNode> = {
  psikolog: Brain, ppi: UserRound, terapi: HeartPulse,
  manik: Gem, yoga: PersonStanding, puzzle: Puzzle, seimbang: Scale, gambar: Palette, kancing: Shirt,
  quran: BookOpenText, sun: Sun, masjid: MoonStar,
  book: BookMarked, calc: Calculator, read: BookOpenText, project: Lightbulb, trophy: Trophy,
  reflect: Compass, parents: Users, palette: Palette, expo: Presentation, trip: Rocket,
  tent: Tent, swim: Waves, goal: Goal, bot: Bot, dance: PartyPopper, medal: Medal,
  ssc: GraduationCap, tahsin: BookHeart, komik: BookImage, shuttle: Shuttle, target: Target, fist: HandFist, silat: ShieldHalf,
  cctv: Cctv, uks: Stethoscope, jemput: CarFront, shield: ShieldCheck,
};

export function Icon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  const C = map[name] ?? Sparkles;
  return <C size={size} aria-hidden className={className} />;
}
