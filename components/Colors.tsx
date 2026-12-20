"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import Slide, { SlideTitle } from "./Slide";

type Swatch = { name: string; hex: string; rgb: string; cmyk: string; top: number; bottom: number };

const ROW1: Swatch[] = [
  { name: "Bleu Ardoise Profond", hex: "#0F172A", rgb: "RGB(15, 23, 42)", cmyk: "CMYK(88, 76, 45, 58)", top: 119, bottom: 85 },
  { name: "Bleu Cobalt Électrique", hex: "#2563EB", rgb: "RGB(37, 99, 235)", cmyk: "CMYK(82, 58, 0, 0)", top: 119, bottom: 85 },
  { name: "Papier Technique", hex: "#F8FAFC", rgb: "RGB(248, 250, 252)", cmyk: "CMYK(3, 1, 1, 0)", top: 119, bottom: 85 },
];
const ROW2: Swatch[] = [
  { name: "Gris Acier", hex: "#64748B", rgb: "RGB(100, 116, 139)", cmyk: "CMYK(62, 47, 32, 8)", top: 78, bottom: 55 },
  { name: "Gris bordure", hex: "#E2E8F0", rgb: "RGB(226, 232, 240)", cmyk: "CMYK(12, 7, 4, 0)", top: 78, bottom: 55 },
];

const CONTRAST = [
  { ratio: "17.1:1 AAA", text: "Texte sombre sur Papier Technique", bg: "#F8FAFC", fg: "#0F172A", ratioFg: "#0F172A", border: false },
  { ratio: "5.1:1 AA", text: "Texte blanc sur Bleu Cobalt", bg: "#2563EB", fg: "#FFFFFF", ratioFg: "#FFFFFF", border: false },
  { ratio: "17.1:1 AAA", text: "Texte blanc sur Bleu Ardoise", bg: "#0F172A", fg: "#FFFFFF", ratioFg: "#FFFFFF", border: true },
  { ratio: "4.6:1 AA", text: "Texte gris sur Papier Technique", bg: "#F8FAFC", fg: "#64748B", ratioFg: "#64748B", border: false },
];

function SwatchCard({ s, copied, onCopy }: { s: Swatch; copied: boolean; onCopy: (hex: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onCopy(s.hex)}
      aria-label={`Copier le code ${s.hex} — ${s.name}`}
      className="group relative block w-full overflow-hidden rounded-[20px] border border-papier bg-papier text-left transition-transform duration-500 ease-precise hover:-translate-y-1"
    >
      <span className="block" style={{ height: s.top, backgroundColor: s.hex }} />
      <span className="block px-5 pt-2 text-ardoise" style={{ minHeight: s.bottom }}>
        <span className="block text-[18px] font-bold sm:text-[20px]">{s.name}</span>
        <span className="block text-[13px] font-normal sm:text-[16px]">
          {s.hex} / {s.rgb} / {s.cmyk}
        </span>
      </span>
      <span
        aria-hidden
        className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ardoise px-3 py-1 text-[12px] font-medium text-papier transition-opacity duration-300 ${
          copied ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        }`}
      >
        {copied ? (
          <>
            <Check size={12} /> Copié
          </>
        ) : (
          "Copier le HEX"
        )}
      </span>
    </button>
  );
}

/** 04 Couleurs */
export default function Colors() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = useCallback(async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = hex;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      document.body.removeChild(ta);
    }
    setCopied(hex);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  }, []);

  return (
    <Slide id="couleurs" label="Couleurs" n={4}>
      <SlideTitle>Palette chromatique &amp; accessibilité.</SlideTitle>
      <p className="sr-only" role="status" aria-live="polite">{copied ? `Code ${copied} copié dans le presse-papiers` : ""}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[38px] lg:grid-cols-3 lg:gap-x-[19px]">
        {ROW1.map((s) => <SwatchCard key={s.hex} s={s} copied={copied === s.hex} onCopy={copy} />)}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-x-[18px]">
        {ROW2.map((s) => <SwatchCard key={s.hex} s={s} copied={copied === s.hex} onCopy={copy} />)}
      </div>

      <h3 className="mt-8 text-[22px] font-bold text-white sm:text-[24px] lg:mt-[22px]">Matrice de contraste WCAG</h3>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[20px]">
        {CONTRAST.map((c, i) => (
          <div
            key={i}
            className={`rounded-[20px] px-[17px] pb-3 pt-3 ${c.border ? "border border-papier" : ""}`}
            style={{ backgroundColor: c.bg, color: c.fg, minHeight: 100 }}
          >
            <p className="text-[20px] font-bold" style={{ color: c.ratioFg }}>{c.ratio}</p>
            <p className="mt-2 text-[16px] font-normal">{c.text}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}
