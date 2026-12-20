import { LogoGroup } from "./Logo";

/**
 * Motif géométrique de la charte (symbole L répété).
 * Sert de repli tant que l'image exportée du Figma n'est pas dans /public/figma/.
 */
export default function Motif({ variant = "solid", className }: { variant?: "solid" | "outline"; className?: string }) {
  const id = `motif-${variant}`;
  const solid = variant === "solid";
  return (
    <svg className={className} width="100%" height="100%" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id} width="76" height="84" patternUnits="userSpaceOnUse">
          <g transform="translate(4 2) scale(0.22) translate(-38.8 -27.5)">
            <LogoGroup variant="symbol" ink={solid ? "#F8FAFC" : "#64748B"} blue={solid ? "#F8FAFC" : "#64748B"} outline={!solid} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="#0F172A" />
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={solid ? 1 : 0.55} />
    </svg>
  );
}
