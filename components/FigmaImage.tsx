"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Sources essayées dans l'ordre (ex. .jpg puis .png). */
  srcs: string[];
  alt: string;
  className?: string;
  /** Affiché tant qu'aucune source n'existe dans /public. */
  fallback: React.ReactNode;
};

/**
 * Image exportée depuis le Figma, déposée dans /public/figma/…
 * Si le fichier est absent, le repli s'affiche à la place (pas d'image cassée).
 */
export default function FigmaImage({ srcs, alt, className, fallback }: Props) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLImageElement>(null);

  // L'erreur de chargement peut survenir avant l'hydratation : on revérifie au montage.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setI((v) => v + 1);
  }, [i]);

  if (i >= srcs.length) return <>{fallback}</>;

  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} key={srcs[i]} src={srcs[i]} alt={alt} loading="lazy" onError={() => setI((v) => v + 1)} className={className} />;
}

/** Repli sobre pour les photos et mockups non encore exportés. */
export function ImageSlot({ file, label }: { file: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} (image à ajouter)`}
      className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#1B2638] px-4 text-center"
    >
      <svg viewBox="0 0 64 64" className="h-9 w-9 text-acier" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
        <rect x="6" y="12" width="52" height="40" />
        <path d="M6 44l16-14 12 10 8-7 16 14" />
      </svg>
      <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-acier">Image à exporter depuis Figma</p>
      <p className="break-all text-[12px] text-acier/70">public{file}</p>
    </div>
  );
}
