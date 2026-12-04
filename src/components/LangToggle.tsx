"use client";

import type { Lang } from "@/lib/lang";

// Pindah bahasa = pindah halaman: "/" (Indonesia) dan "/en" (English). Tetap tautan biasa (ramah mesin pencari, hreflang,
// jalan tanpa JS). Dengan JS: bagian yang sedang dibaca ikut terbawa (mis. sedang di #guru -> /en#guru),
// karena id seksi sama di kedua bahasa.
const SECTIONS = "main section[id]";
function currentSection(): string {
  if (location.hash.length > 1) return location.hash;
  let best = "";
  for (const el of document.querySelectorAll<HTMLElement>(SECTIONS)) {
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.35) best = el.id;
  }
  return best && best !== "hero" ? `#${best}` : "";
}
export function LangToggle({ lang, label, className = "", onDark = false }: { lang: Lang; label: string; className?: string; onDark?: boolean }) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center rounded-full p-0.5 text-[13px] font-semibold transition-colors ${onDark ? "bg-white/15" : "bg-brand-50"} ${className}`}
    >
      {(["id", "en"] as const).map((l) => (
        <a
          key={l}
          href={l === "en" ? "/en" : "/"}
          hrefLang={l}
          lang={l}
          aria-current={lang === l ? "true" : undefined}
          onClick={(e) => {
            if (lang === l || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            const hash = currentSection();
            if (!hash) return;
            e.preventDefault();
            window.location.assign((l === "en" ? "/en" : "/") + hash);
          }}
          className={`grid h-7 place-items-center rounded-full px-2.5 uppercase transition ${
            lang === l
              ? "bg-white text-navy-900 shadow-sm"
              : onDark
                ? "text-white hover:text-white"
                : "text-navy-700 hover:text-navy-900"
          }`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
