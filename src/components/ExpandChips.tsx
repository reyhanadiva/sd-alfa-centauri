"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";

// Beberapa chip + tombol "+N lainnya". Sisanya muncul dengan transisi halus (bukan tiba-tiba).
export function ExpandChips({ items, lang, visible = 3 }: { items: readonly string[]; lang: Lang; visible?: number }) {
  const { why } = getT(lang);
  const [open, setOpen] = useState(false);
  const rest = items.length - visible;

  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.slice(0, visible).map((p) => (
        <Chip key={p}>{p}</Chip>
      ))}
      {items.slice(visible).map((p, i) => (
        <li
          key={p}
          aria-hidden={!open}
          style={{ transitionDelay: open ? `${i * 70}ms` : "0ms" }}
          className={`inline-flex h-8 origin-left items-center whitespace-nowrap rounded-full bg-white/20 text-[14px] font-semibold ring-1 ring-white/30 backdrop-blur-md transition-all duration-500 ease-brand ${
            open ? "max-w-[18rem] scale-100 px-3 opacity-100" : "pointer-events-none -ml-2 max-w-0 scale-75 overflow-hidden px-0 opacity-0 !ring-0"
          }`}
        >
          {p}
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="btn-sm inline-flex cursor-pointer items-center gap-1 rounded-full bg-white font-semibold text-navy-900 shadow-lg shadow-navy-900/20 transition hover:scale-105 hover:bg-brand-50 active:scale-95"
        >
          {open ? why.close : why.more.replace("{n}", String(rest))}
          <ChevronDown size={16} aria-hidden className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </li>
    </ul>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="btn-sm inline-flex items-center rounded-full bg-white/20 font-semibold ring-1 ring-white/30 backdrop-blur-md">
      {children}
    </li>
  );
}
