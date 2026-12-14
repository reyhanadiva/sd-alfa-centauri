"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";
import { Photo } from "./Photo";
import { Words } from "./Words";
import { Sparkle } from "./space/Art";
import { Toy } from "./space/Toy";
import { Rich } from "./Rich";

// FAQ: foto + tombol "tanya admin" di kiri (membuka WhatsApp dengan pesan template; tanpa backend),
// daftar pertanyaan di kanan (satu terbuka, transisi tinggi halus).
export function Faq({ lang }: { lang: Lang }) {
  const faq = getT(lang).faq;
  const faqs = faq.items;
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-clip bg-[linear-gradient(180deg,#fff4dc_0%,#f4faff_45%,#e6f5ff_100%)] px-5 py-16 sm:px-8 lg:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Toy name="kite" className="kite-sway absolute -right-4 -top-2 hidden h-auto w-14 sm:block sm:right-2 sm:top-8 sm:w-16 lg:right-[3%] lg:w-20" />
        <Sparkle className="twinkle absolute left-[48%] top-14 w-4" color="#48b9f2" />
      </div>
      <div className="mx-auto w-full max-w-[78rem]">
        <h2 id="faq-title" className="h-section">
          <Words text={faq.title[0] + faq.title[1]} />
        </h2>

        <div className="mt-8 grid items-start gap-4 lg:mt-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Kiri: foto + tanya admin */}
          {/* HP: daftar pertanyaan dulu, kartu "hubungi admin" sesudahnya (orang tua mencari jawaban lebih dulu) */}
          <div className="relative max-lg:order-last lg:sticky lg:top-24">
          <div className="reveal relative isolate min-h-[24rem] overflow-hidden rounded-[1.5rem] lg:min-h-[30rem]">
            <Photo src="/images/siswa-membaca.webp" alt={faq.photoAlt} label={faq.photoLabel} sizes="(min-width:1024px) 660px, 150vw" className="-z-10 object-[30%_40%]" />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-5 shadow-lift">
              <p className="text-[17px] font-semibold leading-snug text-navy-900">{faq.noAnswer}</p>
              <p className="mt-0.5 text-[14px] text-navy-700">{faq.help}</p>
              <a
                href={faq.askWa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-center text-[15px] font-semibold leading-tight text-white transition hover:bg-brand-700"
              >
                <MessageCircle size={18} aria-hidden /> {faq.ask}
              </a>
            </div>
          </div>

          </div>

          {/* Kanan: daftar pertanyaan */}
          <ul className="reveal flex flex-col gap-2">
            {faqs.map((f, i) => {
              const on = open === i;
              return (
                <li key={f.q} className={`overflow-hidden rounded-xl ring-1 transition-colors duration-300 ${on ? "bg-white ring-brand-300 shadow-soft" : "bg-white ring-paper-line hover:ring-brand-200"}`}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(on ? -1 : i)}
                      id={`faq-q-${i}`}
                      className="flex min-h-12 w-full items-center gap-4 px-5 py-3 text-left"
                    >
                      <span className="flex-1 text-[16px] font-semibold leading-snug text-navy-900">{f.q}</span>
                      <span className="mr-2 text-navy-700">
                        {on ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} inert={!on} className={`grid transition-[grid-template-rows] duration-300 ease-brand ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden px-5 pr-6 text-[15px] leading-relaxed text-navy-700">
                      <span className="block pb-4"><Rich text={f.a} strong="font-semibold text-navy-900" /></span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
