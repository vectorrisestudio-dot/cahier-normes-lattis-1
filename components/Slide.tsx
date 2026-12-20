import { HeaderIcon } from "./Logo";

/** En-tête commun à toutes les planches du Livre des normes. */
export function SlideHeader({ label }: { label: string }) {
  return (
    <header className="flex items-start justify-between pt-6 lg:pt-[31px]">
      <a href="#couverture" aria-label="Lattis — retour à la couverture" className="block shrink-0">
        <HeaderIcon className="h-auto w-[54px] sm:w-[72px] lg:w-[92px]" />
      </a>
      <div className="mt-2 flex items-center gap-4 text-[15px] font-medium text-white sm:gap-[25px] sm:text-[17px] lg:mt-[30px] lg:text-[20px]">
        <span>{label}</span>
        <span aria-hidden className="h-[28px] w-px bg-papier lg:h-[37px]" />
        <span className="hidden whitespace-nowrap sm:inline">LATTIS - LIVRE DES NORMES</span>
      </div>
    </header>
  );
}

type Props = {
  id: string;
  /** Libellé affiché dans l'en-tête (ex. « Marque »). */
  label: string;
  /** Numéro de planche (1–10) affiché en bas à droite. */
  n: number;
  /** Titre de planche (ex. « Mission & positionnement »). Optionnel : la couverture n'en a pas. */
  children: React.ReactNode;
  className?: string;
};

/** Planche 1440 × 900 du Figma, rendue en section fluide. */
export default function Slide({ id, label, n, children, className = "" }: Props) {
  return (
    <section id={id} aria-label={label} className="relative bg-ardoise text-white">
      <div
        className={`relative mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-5 pb-20 sm:px-10 lg:min-h-[900px] lg:px-[60px] ${className}`}
      >
        <SlideHeader label={label} />
        {children}
        <p className="absolute bottom-6 right-5 text-[12px] font-bold text-papier sm:right-10 lg:bottom-[22px] lg:right-[60px]">
          1/1
        </p>
      </div>
    </section>
  );
}

/** Titre de planche (34 px bold dans le Figma). */
export function SlideTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-8 text-[clamp(26px,2.2vw+10px,34px)] font-bold leading-normal text-white lg:mt-[40px]">
      {children}
    </h2>
  );
}
