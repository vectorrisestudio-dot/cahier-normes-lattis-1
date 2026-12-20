import Logo, { LogoGroup } from "./Logo";
import Slide, { SlideTitle } from "./Slide";
import { COLORS } from "@/lib/logo";

function Card({
  tone,
  label,
  children,
}: {
  tone: "light" | "dark";
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  const cls = tone === "light" ? "bg-papier text-ardoise" : "border border-papier bg-ardoise text-papier";
  return (
    <div className={`flex min-h-[169px] items-center rounded-[10px] px-5 py-4 sm:px-8 ${cls}`}>
      <p className="w-[92px] shrink-0 text-[17px] font-bold sm:w-[130px] sm:text-[20px]">{label}</p>
      <span aria-hidden className="mx-3 h-[96px] w-px shrink-0 bg-current sm:mx-6" />
      <div className="flex min-w-0 flex-1 items-center justify-center">{children}</div>
    </div>
  );
}

const LOGO_CLS = "h-auto w-full max-w-[330px]";

/** Zone de protection : emprise du logo + marge « x » (côté du point carré), repères roses. */
function ProtectionZone() {
  const x = 48.6;
  const bx = 38.8, by = 27.5, bw = 1162.4, bh = 345;
  const pink = "#E0449B";
  return (
    <svg viewBox="-16 -27 1270 452" role="img" aria-label="Zone de protection du logo : marge égale à la hauteur du point carré" className="h-auto w-full max-w-[357px]">
      <rect x={bx - x} y={by - x} width={bw + 2 * x} height={bh + 2 * x} fill="none" stroke="#2563EB" strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      <rect x={bx} y={by} width={bw} height={bh} fill="none" stroke="#2563EB" strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      {[
        [bx + bw / 2 - 34, by - x],
        [bx + bw / 2 - 34, by + bh],
        [bx - x, by + bh / 2 - 34],
        [bx + bw, by + bh / 2 - 34],
      ].map(([px, py], i) => (
        <rect key={i} x={px} y={py} width={i < 2 ? 68 : x} height={i < 2 ? x : 68} fill="none" stroke={pink} strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      ))}
      <LogoGroup variant="full" ink={COLORS.ardoise} />
    </svg>
  );
}

/** 03 Logo */
export default function LogoSheet() {
  return (
    <Slide id="logo" label="Logo" n={3}>
      <SlideTitle>{"Système logotypique & règles d'usage."}</SlideTitle>

      <div className="mt-8 grid gap-[18px] lg:mt-[36px] lg:grid-cols-2 lg:gap-x-[20px]">
        <Card tone="light" label={<>Logo<br />principal</>}>
          <Logo variant="full" ink={COLORS.ardoise} className={LOGO_CLS} />
        </Card>

        <Card tone="dark" label={<>Logo<br />inversé 1</>}>
          <Logo variant="full" className={LOGO_CLS} />
        </Card>

        <Card tone="dark" label={<>Logo<br />inversé 2</>}>
          <Logo variant="full" blue={COLORS.papier} className={LOGO_CLS} />
        </Card>

        <Card tone="light" label={<>Icône<br />isométrique<br />seule</>}>
          <div className="flex items-center gap-3 sm:gap-6">
            <Logo variant="symbol" ink={COLORS.ardoise} blue={COLORS.ardoise} className="h-[84px] w-auto sm:h-[113px]" />
            <Logo variant="symbol" ink={COLORS.ardoise} className="h-[84px] w-auto sm:h-[113px]" />
            <span className="flex h-[96px] w-[96px] items-center justify-center bg-ardoise sm:h-[140px] sm:w-[140px]">
              <Logo variant="symbol" blue={COLORS.papier} className="h-[72px] w-auto sm:h-[100px]" />
            </span>
          </div>
        </Card>

        <Card tone="light" label={<>Zone de<br />Protection</>}>
          <ProtectionZone />
        </Card>

        <Card tone="dark" label={<>Tailles<br />Minimales</>}>
          <div className="space-y-6 self-center text-[16px] font-bold text-white sm:text-[20px]">
            <p>Écran : 110 px complet / 24 px icône</p>
            <p>Print : 28 mm / 8 mm</p>
          </div>
        </Card>
      </div>
    </Slide>
  );
}
