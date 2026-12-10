import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import maquette from "../../assets/OlivOil/oliveoilDekstop.png";

// Informations du dossier

export const project = {
  slug: "projet3",
  name: "Olive Oil",
  color: "var(--color-taupe)",
  textColor: "var(--color-bordeaux)",
  scriptColor: "var(--color-blanc-rose)",
};

// Animation d'apparition

function Reveal({ children, className = "" }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`min-w-0 ${className}`}
      initial={reduced ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduced ? 0 : 0.5,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// Page du projet

function Projet3() {
  const dialog = useRef(null);

  return (
    <article className="text-noir mx-auto w-full max-w-[1800px] px-5 md:px-12">
      <section className="grid min-h-svh items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        {/* Présentation du projet */}

        <Reveal className="space-y-5">
          <p className="text-sm tracking-widest uppercase">UI Design</p>

          <h1 className="text-bordeaux font-serif text-6xl md:text-8xl">
            Olive Oil
          </h1>

          <p className="text-bordeaux text-xl font-medium md:text-2xl">
            Le terroir au cœur d'une expérience digitale.
          </p>

          <p className="leading-relaxed md:text-lg">
            Dans le cadre de ma formation en BUT MMI, j'ai conçu la maquette
            d'un site vitrine pour Olive Oil, une marque d'huile d'olive
            artisanale issue d'une exploitation familiale située à
            Aix-en-Provence.
          </p>

          <p className="leading-relaxed md:text-lg">
            L'objectif était de moderniser son image tout en conservant son
            authenticité, son ancrage local et son savoir-faire artisanal. Le
            site devait valoriser les produits, l'histoire de la marque et son
            exploitation.
          </p>

          <h2 className="text-bordeaux pt-4 font-serif text-3xl">
            Mon approche graphique
          </h2>

          <p className="leading-relaxed md:text-lg">
            J'ai choisi une palette de couleurs inspirée de la nature et du
            terroir méditerranéen, associant des nuances de vert olive, de crème
            et des teintes chaleureuses.
          </p>

          <p className="leading-relaxed md:text-lg">
            Les titres imposants contrastent avec une typographie plus légère.
            Les photographies, présentées comme des souvenirs instantanés,
            renforcent la dimension familiale et authentique de la marque.
          </p>

          <p className="leading-relaxed md:text-lg">
            J'ai imaginé une navigation fluide permettant de découvrir
            l'histoire d'Olive Oil, ses collections, ses terres et ses points de
            vente.
          </p>

          {/* Informations du projet */}

          <div className="grid grid-cols-2 gap-6 pt-5 md:grid-cols-3">
            <div>
              <p className="text-xs tracking-wider uppercase">Domaine</p>

              <p className="mt-2 font-medium">UI Design</p>
            </div>

            <div>
              <p className="text-xs tracking-wider uppercase">Support</p>

              <p className="mt-2 font-medium">Site vitrine</p>
            </div>

            <div>
              <p className="text-xs tracking-wider uppercase">Réalisation</p>

              <p className="mt-2 font-medium">Maquette web</p>
            </div>
          </div>

          <p className="pt-3 text-sm">
            Projet universitaire — Direction artistique et conception
            d'interface.
          </p>
        </Reveal>

        {/* Aperçu de la maquette */}

        <Reveal className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => dialog.current.showModal()}
            aria-label="Afficher la maquette complète Olive Oil"
            className="group block w-full max-w-[600px] cursor-zoom-in"
          >
            <div className="h-[65svh] overflow-hidden md:h-[78svh]">
              <img
                src={maquette}
                alt="Maquette du site vitrine Olive Oil"
                className="block h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
              />
            </div>

            <p className="mt-4 text-sm font-medium underline-offset-4 group-hover:underline">
              Voir la maquette complète ↗
            </p>
          </button>

          <p className="text-xs">Maquette desktop — Site vitrine Olive Oil</p>
        </Reveal>
      </section>

      {/* Agrandissement de la maquette */}

      <dialog
        ref={dialog}
        aria-label="Maquette complète Olive Oil"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialog.current.close();
          }
        }}
        className="bg-blanc-rose text-noir backdrop:bg-noir/85 fixed inset-0 m-auto max-h-[94dvh] w-[94vw] max-w-[1000px] overflow-hidden"
      >
        {/* En-tête de la fenêtre */}

        <div className="flex items-center justify-between gap-4 px-5 py-3">
          <p className="text-sm font-medium">Olive Oil — Maquette desktop</p>

          <button
            type="button"
            autoFocus
            onClick={() => dialog.current.close()}
            aria-label="Fermer la maquette"
            className="bg-bordeaux text-blanc-rose flex size-10 cursor-pointer items-center justify-center rounded-full text-2xl"
          >
            ×
          </button>
        </div>

        {/* Image complète avec défilement */}

        <div className="max-h-[80dvh] overflow-y-auto overscroll-contain">
          <img
            src={maquette}
            alt="Maquette intégrale du site Olive Oil, de l'accueil au footer"
            className="block h-auto w-full"
          />
        </div>
      </dialog>
    </article>
  );
}

export default Projet3;
