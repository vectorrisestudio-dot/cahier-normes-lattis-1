import Slide, { SlideTitle } from "./Slide";

const SCALE = [
  { label: "H1 Display", cls: "text-[34px] font-bold sm:text-[48px]", spec: "48px / 110%", desc: "Futura Bold — Titres principaux" },
  { label: "H2 Section", cls: "text-[26px] font-medium sm:text-[32px]", spec: "32px / 120%", desc: "Futura Medium — Titres de section" },
  { label: "H3 Carte", cls: "text-[20px] font-normal", spec: "20px / 130%", desc: "Futura Book — Titres de cartes et modules" },
  { label: "Body", cls: "text-[16px] font-normal", spec: "16px / 150%", desc: "Futura Book — Corps de texte et paragraphes" },
  { label: "Data Tag", cls: "text-[12px] font-medium", spec: "12px / 140%", desc: "Futura Medium — Badges, statuts et données" },
];

/** 05 Typographie */
export default function Typography() {
  return (
    <Slide id="typographie" label="Typographie" n={5}>
      <SlideTitle>Hiérarchie &amp; lisibilité.</SlideTitle>

      <div className="mt-8 grid gap-5 lg:mt-[26px] lg:grid-cols-2 lg:gap-x-[20px]">
        <div className="rounded-[20px] bg-carte px-[13px] pb-5 pt-[6px] text-ardoise">
          <p className="text-[24px] font-bold">Futura</p>
          <p className="text-[64px] font-bold leading-[1.2] sm:text-[80px]">Aa</p>
          <p className="mt-[2px] text-[12px] font-bold">
            <span className="font-light">Light /</span> <span className="font-normal">Book /</span> <span className="font-medium">Medium /</span> Bold
          </p>
          <p className="mt-4 text-[20px] font-bold sm:text-[24px]">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p className="text-[20px] font-bold sm:text-[24px]">abcdefghijklmnopqrstuvwxyz</p>
          <p className="mt-2 text-[16px] font-medium sm:text-[20px]">Police principale — Titres, navigation et corps de texte.</p>
        </div>

        <div className="rounded-[20px] bg-carte px-[13px] pb-5 pt-[6px] text-ardoise">
          <p className="text-[24px] font-bold">Futura Medium / Condensed</p>
          <p className="break-all text-[44px] font-bold leading-[1.2] sm:text-[80px]">0123456789</p>
          <p className="text-[16px] font-medium sm:text-[20px]">Métadonnées, dates, ID de tâches #LTS-104</p>
          <p className="mt-4 text-[20px] font-bold sm:text-[24px]">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p className="text-[20px] font-bold sm:text-[24px]">abcdefghijklmnopqrstuvwxyz</p>
        </div>
      </div>

      <h3 className="mt-6 text-[22px] font-bold text-white sm:text-[24px] lg:mt-[4px]">Échelle typographique</h3>
      <div className="mt-[2px] border-t border-papier">
        {SCALE.map((r, i) => (
          <div
            key={r.label}
            className={`grid items-end gap-x-6 gap-y-1 py-3 lg:grid-cols-[558px_224px_1fr] ${i < SCALE.length - 1 ? "border-b border-papier/60" : ""}`}
          >
            <p className={`${r.cls} leading-[1.2] text-white`}>{r.label}</p>
            <p className="text-[14px] font-normal text-white sm:text-[16px]">{r.spec}</p>
            <p className="text-[14px] font-normal text-white sm:text-[16px]">{r.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}
