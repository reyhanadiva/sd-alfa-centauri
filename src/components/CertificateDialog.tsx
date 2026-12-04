"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Award, X } from "lucide-react";
import { getT, type Lang } from "@/lib/i18n";

export function CertificateDialog({ variant = "solid", lang }: { variant?: "solid" | "link" | "dark"; lang: Lang }) {
  const { cert } = getT(lang);
  const ref = useRef<HTMLDialogElement>(null);
  const [press, setPress] = useState(false);
  // Dialog langsung terbuka; efek "ditekan" tetap berjalan bersamaan (tidak lagi menunda 0,24 dtk).
  const openDialog = () => {
    setPress(true);
    ref.current?.showModal();
    setTimeout(() => setPress(false), 240);
  };

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className={`${press ? "pressing " : ""}${
          variant === "link"
            ? "relative z-10 -my-3 inline-flex min-h-11 items-center gap-2 whitespace-nowrap py-3 text-[14px] font-semibold text-navy-900 underline decoration-navy-900/30 underline-offset-4 transition hover:decoration-navy-900"
            : variant === "dark"
              ? "btn-md inline-flex items-center gap-2 rounded-full bg-navy-900 font-semibold text-white transition hover:bg-navy-700"
              : "btn-md inline-flex items-center gap-2 rounded-full bg-white font-semibold text-brand-700 transition hover:bg-brand-50"
        }`}
      >
        <Award size={16} aria-hidden /> {cert.open}
      </button>

      <dialog
        ref={ref}
        aria-label={cert.aria}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="pop-dialog m-auto w-[min(94vw,52rem)] rounded-3xl bg-white p-0 shadow-lift"
      >
        <div className="flex items-center justify-between px-6 pt-5">
          <h3 className="font-display text-lg font-semibold">{cert.title}</h3>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label={cert.close}
            className="grid size-10 place-items-center rounded-full bg-brand-50 text-navy-800 transition hover:bg-brand-100"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <div className="p-6">
          <div className="relative aspect-[1306/924] overflow-hidden rounded-2xl bg-brand-50 ring-1 ring-brand-100">
            <Image src={cert.img} alt={cert.alt} fill sizes="52rem" className="object-contain" />
          </div>
          <p className="mt-3 text-center text-[14px] text-navy-700">{cert.info}</p>
        </div>
      </dialog>
    </>
  );
}
