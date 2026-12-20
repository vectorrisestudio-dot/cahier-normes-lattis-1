"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LattisLogoAnimated from "./LattisLogoAnimated";
import { SlideHeader } from "./Slide";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

/** 01 Couverture — fond ardoise, logo animé, en-tête « Accueil | LATTIS - LIVRE DES NORMES ». */
export default function Cover() {
  return (
    <section id="couverture" aria-label="Couverture" className="relative bg-ardoise">
      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-5 pb-10 sm:px-10 lg:min-h-[900px] lg:px-[60px]">
        <SlideHeader label="Accueil" />

        <div className="my-auto flex flex-col items-center py-10">
          <LattisLogoAnimated className="w-full max-w-[1240px]" />

          <motion.p {...fadeUp(1.7)} className="mt-6 max-w-xl text-center text-[18px] font-normal leading-snug text-papier/85 sm:text-[20px]">
            Plateforme SaaS B2B de planification et de suivi de projets, conçue à Ottawa.
          </motion.p>

          <motion.div {...fadeUp(1.85)} className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#marque"
              className="group inline-flex items-center justify-center gap-3 rounded-[10px] bg-cobalt px-7 py-4 text-[16px] font-medium text-papier transition-colors duration-300 hover:bg-[#1D4FD8]"
            >
              Explorer la charte
              <ArrowRight size={16} className="transition-transform duration-300 ease-precise group-hover:translate-x-1" />
            </a>
            <a
              href="#mockups"
              className="inline-flex items-center justify-center rounded-[10px] border border-papier px-7 py-4 text-[16px] font-medium text-papier transition-colors duration-300 hover:bg-papier hover:text-ardoise"
            >
              Voir les mockups
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
