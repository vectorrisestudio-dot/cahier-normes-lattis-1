"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Dimensions de la carte dans le Figma (px). Les enfants se positionnent dans ce repère. */
  w: number;
  h: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Reproduit une carte du Figma au pixel près à n'importe quelle largeur :
 * le contenu est posé en coordonnées Figma puis mis à l'échelle du conteneur.
 */
export default function FitCanvas({ w, h, className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / w);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="absolute left-0 top-0" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
        {children}
      </div>
    </div>
  );
}

/** Pose un élément aux coordonnées Figma (relatives à la carte). */
export function At({
  x,
  y,
  w,
  h,
  className = "",
  style,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div className={`absolute ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}
