import { COLORS, FIGMA_BLUE, FULL_PATHS, ICON, SYMBOL_PATHS, VIEWBOX, WORDMARK_PATHS, type LogoPath } from "@/lib/logo";

type Variant = "full" | "wordmark" | "symbol";

type GroupProps = {
  variant?: Variant;
  /** Couleur du symbole et des lettres (blanc cassé = logo sur fond ardoise). */
  ink?: string;
  /** Couleur du bloc bleu et du point carré. */
  blue?: string;
  /** Contours seuls (motifs). */
  outline?: boolean;
  /** Épaissit les tracés (exemple « effets » interdit). */
  thick?: number;
};

const PATHS: Record<Variant, LogoPath[]> = {
  full: FULL_PATHS,
  wordmark: WORDMARK_PATHS,
  symbol: SYMBOL_PATHS,
};

/** Tracés exacts du Figma, sans balise <svg> (réutilisable dans des schémas). */
export function LogoGroup({ variant = "full", ink = COLORS.papier, blue = COLORS.cobalt, outline = false, thick = 0 }: GroupProps) {
  return (
    <g>
      {PATHS[variant].map((p, i) => {
        const color = p.fill === FIGMA_BLUE ? blue : ink;
        if (p.stroke) {
          return (
            <path key={i} d={p.d} fill="none" stroke={color} strokeWidth={0.6} strokeMiterlimit={10} vectorEffect="non-scaling-stroke" />
          );
        }
        if (outline) {
          return <path key={i} d={p.d} fill="none" stroke={color} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
        }
        return (
          <path
            key={i}
            d={p.d}
            fill={color}
            {...(thick ? { stroke: color, strokeWidth: thick, strokeLinejoin: "round" as const } : {})}
          />
        );
      })}
    </g>
  );
}

type Props = GroupProps & {
  /** Autorise l'étirement (exemple « proportions » interdit). */
  distort?: boolean;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
};

/** Logo statique construit à partir des tracés exacts du Figma. */
export default function Logo({ distort = false, className, style, title = "lattis.", ...group }: Props) {
  const variant = group.variant ?? "full";
  return (
    <svg
      viewBox={VIEWBOX[variant]}
      role="img"
      aria-label={title}
      className={className}
      style={style}
      preserveAspectRatio={distort ? "none" : "xMidYMid meet"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <LogoGroup {...group} />
    </svg>
  );
}

/** Icône d'en-tête des planches (blanc). */
export function HeaderIcon({ className }: { className?: string }) {
  return (
    <svg viewBox={ICON.viewBox} className={className} role="img" aria-label="Lattis" xmlns="http://www.w3.org/2000/svg">
      <title>Lattis</title>
      {ICON.paths.map((p, i) =>
        p.stroke ? (
          <path key={i} d={p.d} fill="none" stroke={p.stroke} strokeWidth={0.6} strokeMiterlimit={10} vectorEffect="non-scaling-stroke" />
        ) : (
          <path key={i} d={p.d} fill={p.fill} />
        ),
      )}
    </svg>
  );
}
