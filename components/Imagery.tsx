import FigmaImage, { ImageSlot } from "./FigmaImage";
import Slide, { SlideTitle } from "./Slide";

const PHOTOS = [
  { file: "/figma/imagerie-espace-de-travail.png", caption: "Espace de travail", alt: "Équipe en réunion dans un espace de travail lumineux" },
  { file: "/figma/imagerie-collaboration-focus.png", caption: "Collaboration & focus", alt: "Ordinateur portable affichant la charte Lattis" },
  { file: "/figma/imagerie-architecture-modulaire.png", caption: "Architecture modulaire", alt: "Façade d'immeuble en béton à volumes modulaires" },
];

/** 07 Imagerie */
export default function Imagery() {
  return (
    <Slide id="imagerie" label="Imagerie" n={7}>
      <SlideTitle>Direction photographique.</SlideTitle>

      <div className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-[24px] lg:gap-x-[19px]">
        {PHOTOS.map((p) => (
          <figure key={p.file} className="rounded-[20px] bg-papier px-5 pb-0 pt-[13px]">
            <div className="aspect-[388/249] overflow-hidden rounded-[20px]">
              <FigmaImage srcs={[p.file]} alt={p.alt} className="h-full w-full object-cover" fallback={<ImageSlot file={p.file} label={p.caption} />} />
            </div>
            <figcaption className="py-[6px] text-center text-[22px] font-bold text-ardoise sm:text-[24px]">{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:mt-[51px] lg:grid-cols-2 lg:gap-x-[20px]">
        <div className="rounded-[20px] border border-papier px-5 pb-4 pt-[10px]">
          <h3 className="text-[22px] font-bold text-papier sm:text-[24px]">TRAITEMENT COLORIMÉTRIQUE</h3>
          <p className="text-[17px] font-medium text-papier sm:text-[20px]">Tons froids et désaturés. Contraste net, lumière naturelle douce.</p>
        </div>
        <div className="rounded-[20px] border border-papier px-5 pb-4 pt-[10px]">
          <h3 className="text-[22px] font-bold text-papier sm:text-[24px]">À ÉVITER</h3>
          <p className="text-[17px] font-medium text-papier sm:text-[20px]">Filtres saturés, éclairages néon, photos posées génériques.</p>
        </div>
      </div>
    </Slide>
  );
}
