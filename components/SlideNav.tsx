"use client";

import { useEffect, useState } from "react";

export const SLIDES = [
  { id: "couverture", label: "01 Couverture" },
  { id: "marque", label: "02 Marque" },
  { id: "logo", label: "03 Logo" },
  { id: "couleurs", label: "04 Couleurs" },
  { id: "typographie", label: "05 Typographie" },
  { id: "elements-graphiques", label: "06 Éléments graphiques" },
  { id: "imagerie", label: "07 Imagerie" },
  { id: "dos-donts", label: "08 Do’s & Don’ts" },
  { id: "applications", label: "09 Applications" },
  { id: "mockups", label: "10 Mockups" },
];

/** Navigation latérale discrète : un repère par planche, cobalt = planche active. */
export default function SlideNav() {
  const [active, setActive] = useState(SLIDES[0].id);

  useEffect(() => {
    const els = SLIDES.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.5, 1] },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Planches du Livre des normes" className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 md:block">
      <ul className="flex flex-col gap-3">
        {SLIDES.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              title={s.label}
              aria-label={s.label}
              aria-current={active === s.id ? "true" : undefined}
              className="group flex h-4 w-4 items-center justify-center"
            >
              <span
                className={`block transition-all duration-300 ease-precise ${
                  active === s.id ? "h-[10px] w-[10px] bg-cobalt" : "h-[6px] w-[6px] bg-papier/40 group-hover:bg-papier"
                }`}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
