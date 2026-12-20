import FitCanvas, { At } from "./FitCanvas";
import FigmaImage from "./FigmaImage";
import Motif from "./Motif";
import Slide, { SlideTitle } from "./Slide";

const CARD = "overflow-hidden rounded-[20px] bg-carte text-ardoise";
const T = "text-[24px] font-bold leading-[1.56] text-ardoise whitespace-nowrap";
const L = "text-[20px] font-medium leading-[1.56] text-ardoise whitespace-nowrap";

/** Grille 12 colonnes : 24 px de colonne, 12 px de gouttière (repère Figma 444 × 154). */
function Grid12() {
  return (
    <svg width="444.64" height="154.09" viewBox="0 0 444.64 154.09" aria-label="Grille modulaire de 12 colonnes" role="img">
      <g stroke="#0F172A" strokeWidth="0.75" fill="none">
        {Array.from({ length: 13 }).map((_, i) => (
          <g key={i}>
            <line x1={0.32 + i * 36} y1="0" x2={0.32 + i * 36} y2="154.09" />
            {i < 12 && <line x1={12.32 + i * 36} y1="0" x2={12.32 + i * 36} y2="154.09" />}
          </g>
        ))}
        <line x1="0.32" y1="22" x2="444.32" y2="22" />
        <line x1="0.32" y1="135.92" x2="444.32" y2="135.92" />
      </g>
      <g fill="#0F172A" fontSize="9" textAnchor="middle" fontFamily="inherit">
        {Array.from({ length: 12 }).map((_, i) => (
          <text key={i} x={24.3 + i * 36} y="82">{i + 1}</text>
        ))}
      </g>
    </svg>
  );
}

/** Position des 9 icônes dans la carte « Iconographie linéaire » (repère Figma, carte 650 × 222). */
const ICONS = [
  { n: 1, x: 84, y: 55, w: 74, h: 73 },
  { n: 2, x: 181, y: 51, w: 73, h: 73 },
  { n: 3, x: 280, y: 51, w: 73, h: 74 },
  { n: 9, x: 367, y: 55, w: 74, h: 73 },
  { n: 4, x: 84, y: 125, w: 73, h: 73 },
  { n: 5, x: 183, y: 125, w: 73, h: 73 },
  { n: 6, x: 280, y: 125, w: 74, h: 73 },
  { n: 7, x: 372, y: 124, w: 74, h: 74 },
  { n: 8, x: 464, y: 88, w: 73, h: 73 },
];

function IconSlot({ n }: { n: number }) {
  return (
    <div className="flex h-full w-full items-center justify-center border border-dashed border-acier text-[11px] font-medium text-acier" title={`public/figma/icone-${n}.png`}>
      {n}
    </div>
  );
}

/** 06 Éléments graphiques */
export default function Graphics() {
  return (
    <Slide id="elements-graphiques" label="Éléments graphiques" n={6}>
      <SlideTitle>Grille, motifs &amp; iconographie.</SlideTitle>

      <div className="mt-8 grid gap-5 lg:mt-[26px] lg:grid-cols-2 lg:gap-x-[21px] lg:gap-y-[26px]">
        {/* Grille modulaire */}
        <FitCanvas w={650} h={258} className={CARD}>
          <At x={10} y={0}><p className={T}>Grille modulaire 12 colonnes</p></At>
          <At x={211} y={50}><p className={L}>12px gutter / 24px colone</p></At>
          <At x={103} y={94}><Grid12 /></At>
        </FitCanvas>

        {/* Motif géométrique */}
        <FitCanvas w={650} h={258} className={CARD}>
          <At x={10} y={0}><p className={T}>Motif géométrique</p></At>
          <At x={18} y={64} w={611} h={174} className="overflow-hidden rounded-[20px]">
            <FigmaImage
              srcs={["/figma/motif-geometrique.png"]}
              alt="Motif géométrique composé du symbole isométrique de Lattis"
              className="h-full w-full object-cover"
              fallback={<Motif />}
            />
          </At>
        </FitCanvas>

        {/* Iconographie linéaire */}
        <FitCanvas w={650} h={222} className={CARD}>
          <At x={10} y={0}><p className={T}>Iconographie linéaire</p></At>
          {ICONS.map((ic) => (
            <At key={ic.n} x={ic.x} y={ic.y} w={ic.w} h={ic.h}>
              <FigmaImage
                srcs={[`/figma/icone-${ic.n}.png`]}
                alt={`Icône isométrique ${ic.n}`}
                className="h-full w-full object-cover"
                fallback={<IconSlot n={ic.n} />}
              />
            </At>
          ))}
        </FitCanvas>

        {/* Bordure & rayons */}
        <FitCanvas w={650} h={222} className={CARD}>
          <At x={10} y={0}><p className={T}>Bordure &amp; rayons</p></At>
          <At x={302} y={34}><p className={L}>Rayon 10px / 20px</p></At>
          <At x={358} y={135}><p className={L}>Bordure 1px</p></At>
          <svg className="absolute left-0 top-0" width="650" height="222" viewBox="0 0 650 222" fill="none" aria-hidden>
            <g stroke="#0F172A" strokeWidth="1">
              <rect x="22.5" y="65.5" width="219" height="126" rx="20" />
              <rect x="35.5" y="77.5" width="76" height="43" rx="10" fill="#0F172A" />
              <line x1="125" y1="88" x2="215" y2="88" />
              <line x1="125" y1="108" x2="215" y2="108" />
              <line x1="35" y1="144" x2="215" y2="144" />
              <line x1="35" y1="161" x2="215" y2="161" />
              <line x1="35" y1="177" x2="215" y2="177" />
              <circle cx="237" cy="74" r="23" strokeDasharray="3 3" />
              {/* flèches */}
              <path d="M262 62 C 275 52, 285 50, 296 50" />
              <path d="M290 46 L 297 50 L 290 55" />
              <path d="M350 150 C 320 150, 290 120, 252 92" />
              <path d="M262 92 L 252 92 L 255 102" />
            </g>
          </svg>
        </FitCanvas>
      </div>

      <h3 className="mt-6 text-[24px] font-bold leading-[1.56] text-papier lg:mt-[10px]">SYSTÈME VISUEL</h3>
      <p className="text-[18px] font-medium text-papier sm:text-[20px]">Ligne 1.5 px — Angles nets — Espacement multiple de 8 px.</p>
    </Slide>
  );
}
