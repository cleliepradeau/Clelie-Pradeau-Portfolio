import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import mockup from "../../assets/hiero/mockup.png";
import mockupRose from "../../assets/hiero/mockup-rose.png";
import mockupBleu from "../../assets/hiero/mockup-bleu.png";
import mockupVert from "../../assets/hiero/mockup-vert.png";

// Informations du dossier

export const project = {
  slug: "projet4",
  name: "Hiero",
  color: "var(--color-prune)",
  textColor: "var(--color-blanc-rose)",
  scriptColor: "var(--color-rose)",
};

// Les trois déclinaisons

const flyers = [
  {
    name: "Britney Spears",
    period: "Janvier — Mars",
    image: mockupRose,
    description:
      "Inspirée de Britney Spears et de son chewing-gum, cette illustration détourne une attitude emblématique de la pop culture. La petite tasse en porcelaine portée en boucle d'oreille fait référence au savoir-faire de Limoges.",
  },
  {
    name: "Mary Poppins",
    period: "Avril — Juin",
    image: mockupBleu,
    description:
      "Le célèbre parapluie de Mary Poppins est repris dans une composition aérienne et théâtrale. Le contraste entre l'animal et son attitude humaine crée une situation volontairement absurde et humoristique.",
  },
  {
    name: "Obélix",
    period: "Juillet — Septembre",
    image: mockupVert,
    description:
      "Inspirée de la silhouette d'Obélix portant son menhir, cette illustration le remplace par un ballon de basket à facettes. Un détournement qui associe l'univers musical à un clin d'œil au CSP Limoges.",
  },
];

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

// Images cliquables

function Visuel({ src, alt, className = "" }) {
  const dialog = useRef(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label={`Agrandir : ${alt}`}
        className="block w-full cursor-zoom-in"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`block h-auto w-full object-contain transition-transform duration-300 motion-safe:hover:scale-[1.03] ${className}`}
        />
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialog.current.close();
          }
        }}
        className="bg-blanc-rose backdrop:bg-noir/85 fixed inset-0 m-auto max-h-[94dvh] w-fit max-w-[94vw] overflow-visible p-2"
      >
        <button
          type="button"
          autoFocus
          onClick={() => dialog.current.close()}
          aria-label="Fermer l'image"
          className="bg-bordeaux text-blanc-rose absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full text-2xl"
        >
          ×
        </button>

        <img
          src={src}
          alt={alt}
          className="block max-h-[85dvh] max-w-full object-contain"
        />
      </dialog>
    </>
  );
}

// Page du projet

function Projet4() {
  return (
    <article className="text-blanc-rose mx-auto w-full max-w-[1800px] px-5 md:px-12">
      {/* 01 — PRÉSENTATION DU PROJET */}

      <section className="grid min-h-svh items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        {/* Texte de présentation */}

        <Reveal className="space-y-5">
          <p className="text-sm tracking-widest uppercase">
            Illustration — Design print
          </p>

          <h1 className="font-serif text-5xl md:text-7xl">Fédération Hiero</h1>

          <p className="text-xl font-medium md:text-2xl">
            La pop culture à travers un chat noir.
          </p>

          <p className="leading-relaxed md:text-lg">
            Dans le cadre de ma formation en BUT MMI, j'ai travaillé sur la
            création d'une série de flyers illustrés pour la Fédération Hiero,
            une association culturelle de Limoges.
          </p>

          <p className="leading-relaxed md:text-lg">
            L'objectif était de proposer des visuels intrigants, humoristiques
            et décalés pour présenter sa programmation musicale, tout en
            intégrant des références à la pop culture et à l'identité locale.
          </p>

          <h2 className="pt-3 font-serif text-3xl md:text-4xl">
            Mon intention artistique
          </h2>

          <p className="leading-relaxed md:text-lg">
            Après avoir étudié les créations de Think Stupid Studio, j'ai
            exploré plusieurs pistes graphiques, entre sérigraphie, photomontage
            et illustration surréaliste.
          </p>

          <p className="leading-relaxed md:text-lg">
            J'ai finalement choisi le chat noir, un animal emblématique de
            l'univers de Hiero, comme fil conducteur de ma collection. Chaque
            visuel détourne une référence reconnaissable à travers une situation
            inattendue.
          </p>

          <p className="leading-relaxed md:text-lg">
            À partir d'une illustration de référence, j'ai utilisé
            l'intelligence artificielle pour développer le personnage et
            explorer différentes poses. J'ai ensuite travaillé le rendu
            graphique, les textures, les couleurs et la mise en page.
          </p>

          {/* Informations techniques */}

          <div className="grid grid-cols-2 gap-5 pt-4 md:grid-cols-3">
            <div>
              <p className="text-xs tracking-wider uppercase">Logiciel</p>

              <p className="mt-2 font-semibold">Photoshop</p>
            </div>

            <div>
              <p className="text-xs tracking-wider uppercase">Support</p>

              <p className="mt-2 font-semibold">Flyer recto-verso</p>
            </div>

            <div>
              <p className="text-xs tracking-wider uppercase">Domaine</p>

              <p className="mt-2 font-semibold">Communication culturelle</p>
            </div>
          </div>
        </Reveal>

        {/* Mockup principal */}

        <Reveal className="space-y-3">
          <Visuel
            src={mockup}
            alt="Collection de flyers illustrés Fédération Hiero"
            className="max-h-[85svh]"
          />

          <p className="text-center text-xs">Présentation de la collection</p>
        </Reveal>
      </section>

      {/* 02 — LES DÉCLINAISONS */}

      <section className="flex min-h-svh flex-col justify-center gap-8 py-10 md:gap-12">
        <Reveal className="space-y-3">
          <p className="text-sm tracking-widest uppercase">
            Déclinaisons graphiques
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Trois références, un personnage.
          </h2>

          <p className="max-w-3xl leading-relaxed md:text-lg">
            Chaque illustration possède son propre univers coloré et sa propre
            référence culturelle, tout en conservant le même personnage, un
            rendu texturé et une identité commune.
          </p>
        </Reveal>

        {/* Les trois mockups */}

        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          {flyers.map((flyer) => (
            <Reveal key={flyer.name} className="space-y-4">
              <Visuel
                src={flyer.image}
                alt={`Flyer Hiero inspiré de ${flyer.name}`}
              />

              <div className="space-y-2">
                <p className="text-xs tracking-widest uppercase">
                  {flyer.period}
                </p>

                <h3 className="font-serif text-3xl md:text-4xl">
                  {flyer.name}
                </h3>

                <p className="leading-relaxed">{flyer.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
}

export default Projet4;
