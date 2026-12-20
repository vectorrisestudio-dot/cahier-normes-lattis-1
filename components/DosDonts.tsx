import FitCanvas, { At } from "./FitCanvas";
import Logo from "./Logo";
import Slide, { SlideTitle } from "./Slide";
import { COLORS } from "@/lib/logo";

const D = COLORS.ardoise;

function Check() {
  return (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" aria-label="Correct" role="img">
      <path d="M14 52 L38 76 L86 24" stroke={D} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" aria-label="À éviter" role="img">
      <path d="M18 18 L82 82 M82 18 L18 82" stroke={D} strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

const W = "h-[61.6px] w-[201.7px]";

/** Carte « Do / Don't » : bon exemple à gauche, mauvais exemple à droite, séparés par un filet. */
function Pair({ good, bad }: { good: React.ReactNode; bad: React.ReactNode }) {
  return (
    <FitCanvas w={650} h={247} className="rounded-[20px] bg-papier">
      <At x={325} y={26} w={1} h={199} className="bg-acier" />
      <At x={113} y={26}><Check /></At>
      <At x={431} y={26}><Cross /></At>
      {good}
      {bad}
    </FitCanvas>
  );
}

const good = <At x={64} y={141}><Logo variant="wordmark" ink={D} className={W} /></At>;

/** 08 Do's & Don'ts */
export default function DosDonts() {
  return (
    <Slide id="dos-donts" label="Do’s & Don’ts" n={8}>
      <SlideTitle>Bonnes &amp; mauvaises pratiques.</SlideTitle>

      <div className="mt-2 grid gap-x-5 gap-y-1 lg:grid-cols-2 lg:gap-x-[20px]">
        <section aria-label="Proportions">
          <h3 className="mb-[6px] text-[22px] font-bold text-papier sm:text-[24px]">Proportions</h3>
          <Pair
            good={good}
            bad={
              <At x={394} y={158}>
                <Logo variant="wordmark" ink={D} distort className="h-[39.6px] w-[201.7px]" />
              </At>
            }
          />
        </section>

        <section aria-label="Couleurs, logo en couleur">
          <h3 className="mb-[6px] text-[22px] font-bold text-papier sm:text-[24px]">Couleurs</h3>
          <Pair
            good={good}
            bad={
              <At x={384} y={141}>
                <Logo variant="wordmark" ink="#FF8A1F" className={W} />
              </At>
            }
          />
        </section>

        <section aria-label="Effets" className="mt-2">
          <h3 className="mb-[6px] text-[22px] font-bold text-papier sm:text-[24px]">Effets</h3>
          <Pair
            good={good}
            bad={
              <At x={387} y={144}>
                <Logo variant="wordmark" ink={D} blue={D} thick={7} className={W} />
              </At>
            }
          />
        </section>

        <section aria-label="Couleurs, logo monochrome" className="mt-2">
          <h3 className="mb-[6px] text-[22px] font-bold text-papier sm:text-[24px]">Couleurs</h3>
          <Pair
            good={good}
            bad={
              <At x={352} y={133}>
                <Logo variant="full" ink={D} blue={D} className="h-[76px] w-[260px]" />
              </At>
            }
          />
        </section>
      </div>
    </Slide>
  );
}
