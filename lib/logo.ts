import data from "./logo-paths.json";

/**
 * Tracés vectoriels EXACTS du logo « lattis. », exportés depuis le Figma
 * (frame 01 Couverture › Lattis Logo 1). Ne pas redessiner.
 *
 * Ordre des 13 tracés : 0-5 = l a t t i s · 6 = point carré · 7-12 = symbole isométrique.
 */
export type LogoPath = { d: string; fill?: string; stroke?: string; strokeWidth?: number };

const P = data.logo.paths as LogoPath[];

export const COLORS = {
  ardoise: "#0F172A",
  papier: "#F8FAFC",
  cobalt: "#2563EB",
} as const;

/** Couleur « bleu » d'origine dans l'export Figma (permet de la remapper). */
export const FIGMA_BLUE = "#0063EF";

export const LETTERS: LogoPath[] = P.slice(0, 6);
export const DOT: LogoPath = P[6];
export const SYMBOL = {
  top: P[7],
  baseRight: P[8],
  baseLeft: P[9],
  barRight: P[10],
  baseTop: P[11], // contour fin (stroke 0.15), sans remplissage
  blue: P[12],
} as const;

export const SYMBOL_PATHS: LogoPath[] = P.slice(7, 13);
export const WORDMARK_PATHS: LogoPath[] = P.slice(0, 7);
export const FULL_PATHS: LogoPath[] = P;

/** Zones utiles (sans les marges du cadre Figma 1240 × 400). */
export const VIEWBOX = {
  frame: "0 0 1240 400",
  full: "38.8 27.5 1162.4 345",
  wordmark: "433.856 82.478 767.329 234.107",
  symbol: "38.8 27.5 310.7 345",
} as const;

/** Icône d'en-tête (92 × 102) : symbole en blanc, utilisé en haut à gauche de chaque planche. */
export const ICON = data.icon as {
  viewBox: string;
  width: number;
  height: number;
  paths: LogoPath[];
};
