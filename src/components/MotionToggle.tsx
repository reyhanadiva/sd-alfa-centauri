"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

// Tombol kecil untuk menjeda animasi dekoratif yang berulang (orbit planet, bintang) di section induknya.
// Menyetel data-hold pada elemen `target` (id); CSS menjeda semua animasi di dalamnya. Disembunyikan saat reduce motion
// (animasi memang sudah berhenti).
export function MotionToggle({ target, pauseLabel, playLabel, className = "" }: { target: string; pauseLabel: string; playLabel: string; className?: string }) {
  const [held, setHeld] = useState(false);
  const toggle = () => {
    const el = document.getElementById(target);
    if (!el) return;
    if (held) delete el.dataset.hold;
    else el.dataset.hold = "";
    setHeld(!held);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={held}
      aria-label={held ? playLabel : pauseLabel}
      className={`grid size-10 place-items-center rounded-full bg-white/10 text-white/80 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20 hover:text-white motion-reduce:hidden ${className}`}
    >
      {held ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
    </button>
  );
}
