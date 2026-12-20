import FitCanvas, { At } from "./FitCanvas";
import FigmaImage from "./FigmaImage";
import Logo from "./Logo";
import Motif from "./Motif";
import Slide, { SlideTitle } from "./Slide";
import { COLORS } from "@/lib/logo";

const H = "text-[24px] font-bold leading-[1.56] text-papier";

/** 09 Applications */
export default function Applications() {
  return (
    <Slide id="applications" label="Applications" n={9}>
      <SlideTitle>Identité en situation.</SlideTitle>

      <div className="mt-6 grid gap-8 lg:mt-[10px] lg:grid-cols-[427px_1fr] lg:gap-x-[20px]">
        {/* Carte de visite */}
        <div>
          <h3 className={H}>Carte de visite</h3>
          <FitCanvas w={427} h={220} className="mt-[10px] rounded-[10px] border border-papier bg-ardoise">
            <At x={113} y={79}><Logo variant="wordmark" className="h-[61.6px] w-[201.7px]" /></At>
          </FitCanvas>

          <FitCanvas w={427} h={220} className="mt-[25px] rounded-[10px] bg-papier">
            <At x={17} y={19}><Logo variant="wordmark" ink={COLORS.ardoise} className="h-[24.4px] w-[80px]" /></At>
            <At x={17} y={78}><p className="whitespace-nowrap text-[24px] font-bold leading-[1.56] text-black">John Doe</p></At>
            <At x={17} y={108}><p className="whitespace-nowrap text-[20px] font-medium leading-[1.56] text-black">Directeur de produit</p></At>
            <At x={17} y={149}><p className="whitespace-nowrap text-[16px] font-normal leading-[1.56] text-black">prenom.nom@lattis.com</p></At>
            <At x={17} y={174}><p className="whitespace-nowrap text-[16px] font-medium leading-[1.56] text-black">613-549-6998</p></At>
          </FitCanvas>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h3 className={H}>Réseaux sociaux</h3>
          <FitCanvas w={873} h={324} className="mt-[10px] rounded-[10px] border border-papier bg-ardoise">
            <At x={16} y={23} w={843} h={279} className="bg-papier" />
            <At x={16} y={23} w={843} h={181} className="overflow-hidden border border-papier">
              <FigmaImage
                srcs={["/figma/applications-banniere.png"]}
                alt="Bannière de réseau social avec motif géométrique"
                className="h-full w-full object-cover"
                fallback={<Motif variant="outline" />}
              />
            </At>
            <At x={338} y={92}><Logo variant="wordmark" className="h-[61.6px] w-[201.7px]" /></At>
            <At x={61} y={119} w={170} h={170} className="rounded-full border border-papier bg-ardoise" />
            <At x={90} y={187}><Logo variant="wordmark" className="h-[34.2px] w-[112px]" /></At>
          </FitCanvas>

          <h3 className={`${H} mt-[16px]`}>Réseaux sociaux</h3>
          <FitCanvas w={873} h={157} className="mt-[10px] rounded-[10px] border border-papier bg-ardoise">
            <At x={111} y={33} w={650} h={124} className="bg-carte" />
            <At x={155} y={55}><Logo variant="wordmark" ink={COLORS.ardoise} className="h-[24.4px] w-[80px]" /></At>
            <svg className="absolute left-0 top-0" width="873" height="157" viewBox="0 0 873 157" aria-hidden>
              <g stroke={COLORS.ardoise} strokeWidth="1" strokeDasharray="2 2" fill="none">
                <line x1="155" y1="33" x2="155" y2="157" />
                <line x1="711" y1="60" x2="711" y2="157" />
                <line x1="110" y1="79" x2="761" y2="79" />
              </g>
            </svg>
          </FitCanvas>
        </div>
      </div>
    </Slide>
  );
}
