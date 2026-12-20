import Logo from "./Logo";
import Slide from "./Slide";

const VALUES = [
  { t: "01 Clarté", d: "Simplifier la complexité pour offrir une visibilité sur l’avancement." },
  { t: "02 Précision", d: "Chaque tâche, échéance et métrique est structurée selon une rigueur millimétrée." },
  { t: "03 Fiabilité", d: "Une infrastructure solide qui garantit la continuité et la confiance des équipes." },
];

/** 02 Marque */
export default function Mission() {
  return (
    <Slide id="marque" label="Marque" n={2}>
      <div className="mt-8 grid gap-10 lg:mt-[22px] lg:grid-cols-[646px_1fr] lg:gap-x-[40px]">
        <div>
          <h2 className="text-[26px] font-bold text-white sm:text-[34px]">Mission &amp; positionnement</h2>
          <p className="mt-5 text-[18px] font-normal text-white sm:text-[20px]">
            Lattis est une plateforme SaaS B2B de planification et de suivi de projets conçue à Ottawa pour les équipes de 5 à 50 personnes.
          </p>
          <p className="mt-3 text-[18px] font-normal text-white sm:text-[20px]">
            {"Notre mission est de rendre l'organisation du travail simple, structurée et transparente, en apportant la rigueur de l'architecture modulaire à la gestion quotidienne des tâches."}
          </p>

          <div className="mt-10 max-w-[427px] bg-papier px-7 py-4 text-[18px] text-ardoise sm:text-[20px]">
            <p className="font-bold">Public cible :</p>
            <p className="font-normal">Gestionnaire de projet, PME &amp; startups tech.</p>
          </div>
        </div>

        <div className="lg:pt-0">
          <Logo variant="full" className="mx-auto w-full max-w-[600px] lg:ml-auto lg:mr-0" />
          <ul className="mt-8 space-y-5 lg:mt-12">
            {VALUES.map((v) => (
              <li key={v.t}>
                <p className="text-[22px] font-bold text-white sm:text-[24px]">{v.t}</p>
                <p className="text-[18px] font-normal text-white sm:text-[20px]">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 max-w-[762px] bg-papier px-[10px] py-4 text-[18px] text-ardoise sm:text-[20px] lg:mt-[56px]">
        <p className="font-bold">Personnalité &amp; ton de voix :</p>
        <p className="font-bold">Rigoureuse, claire, fiable, moderne.</p>
        <p className="font-normal">Un ton pragmatique, objectif et direct, axé sur la performance et la clarté opérationnelle.</p>
      </div>
    </Slide>
  );
}
