"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import FigmaImage, { ImageSlot } from "./FigmaImage";
import Slide, { SlideTitle } from "./Slide";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Titres exacts du Figma (les trois derniers y portent le même intitulé).
const MOCKUPS = [
  { src: "/mockups/01-signaletique.jpg", title: "Signalétique bureau", alt: "Enseigne Lattis sur un mur en béton dans un bureau" },
  { src: "/mockups/02-dashboard.jpg", title: "Écran d’accueil", alt: "Ordinateur portable affichant le tableau de bord Lattis" },
  { src: "/mockups/03-carnet.jpg", title: "Signalétique bureau", alt: "Carnet bleu nuit portant le logo Lattis et un stylo" },
  { src: "/mockups/04-badge.jpg", title: "Signalétique bureau", alt: "Badge d'accès Lattis sur un cordon" },
];

const srcsOf = (src: string) => [src, src.replace(/\.jpg$/, ".png"), src.replace(/\.jpg$/, ".jpeg")];

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (i: number) => void }) {
  const m = MOCKUPS[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const prev = useCallback(() => onChange((index - 1 + MOCKUPS.length) % MOCKUPS.length), [index, onChange]);
  const next = useCallback(() => onChange((index + 1) % MOCKUPS.length), [index, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [onClose, prev, next]);

  const btn = "absolute z-10 inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-papier bg-ardoise/80 text-papier transition-colors hover:bg-papier hover:text-ardoise";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Mockup ${index + 1} — ${m.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ardoise/95 p-4 backdrop-blur-sm md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer" className={`${btn} right-4 top-4 md:right-8 md:top-8`}><X size={20} /></button>
      <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Mockup précédent" className={`${btn} left-2 top-1/2 -translate-y-1/2 md:left-8`}><ChevronLeft size={20} /></button>
      <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Mockup suivant" className={`${btn} right-2 top-1/2 -translate-y-1/2 md:right-8`}><ChevronRight size={20} /></button>

      <motion.figure
        key={m.src}
        className="w-full max-w-6xl"
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-video w-full overflow-hidden rounded-[10px] border border-papier bg-[#1B2638]">
          <FigmaImage srcs={srcsOf(m.src)} alt={m.alt} className="h-full w-full object-contain" fallback={<ImageSlot file={m.src} label={m.title} />} />
        </div>
        <figcaption className="mt-4 flex items-center justify-between text-[18px] font-bold text-papier">
          <span>{m.title}</span>
          <span className="text-[14px] font-medium text-acier">{index + 1} / {MOCKUPS.length}</span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

/** 10 Mockups — grille 2 × 2, 4 images haute définition, lightbox au clic. */
export default function Mockups() {
  const [open, setOpen] = useState<number | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = useRef(0);

  const close = useCallback(() => {
    setOpen(null);
    requestAnimationFrame(() => refs.current[last.current]?.focus());
  }, []);
  const change = useCallback((i: number) => { last.current = i; setOpen(i); }, []);

  return (
    <Slide id="mockups" label="Mockups" n={10}>
      <SlideTitle>l’identité dans le réel.</SlideTitle>

      <ul className="mt-6 grid gap-5 lg:mt-[8px] lg:grid-cols-2 lg:gap-x-[21px] lg:gap-y-[25px]">
        {MOCKUPS.map((m, i) => (
          <motion.li
            key={m.src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.08, ease: EASE }}
          >
            <button
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              onClick={() => { last.current = i; setOpen(i); }}
              aria-label={`Agrandir le mockup ${i + 1} — ${m.title}`}
              className="group block w-full rounded-[10px] border border-papier bg-ardoise px-[19px] pb-[22px] pt-[10px] text-left"
            >
              <span className="block text-[22px] font-bold text-papier sm:text-[24px]">{m.title}</span>
              <span className="mt-[2px] block aspect-[615/226] overflow-hidden bg-[#1B2638]">
                <FigmaImage
                  srcs={srcsOf(m.src)}
                  alt={m.alt}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-precise group-hover:scale-[1.04]"
                  fallback={<ImageSlot file={m.src} label={m.title} />}
                />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onChange={change} />}</AnimatePresence>
    </Slide>
  );
}
