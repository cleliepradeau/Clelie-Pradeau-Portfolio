import { motion, useReducedMotion } from "motion/react";

import video from "../../assets/anim-italie/PRADEAUClélie_motiondesign_lieutouristique.mp4";

// Informations du dossier

export const project = {
  slug: "projet2",
  name: "Amalfi Coast",
  color: "var(--color-noir)",
  textColor: "var(--color-rose)",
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

function Projet2() {
  const reduced = useReducedMotion();

  return (
    <article className="text-blanc-rose mx-auto w-full max-w-[1800px] px-5 md:px-12">
      <section className="grid min-h-svh items-center gap-8 md:grid-cols-[1fr_0.85fr] md:gap-16">
        {/* Présentation du projet */}

        <Reveal className="space-y-5">
          <p className="text-sm tracking-widest uppercase">Motion design</p>

          <h1 className="text-rose font-serif text-6xl md:text-8xl">
            Amalfi Coast
          </h1>

          <p className="text-rose text-xl font-medium md:text-2xl">
            Une illustration qui prend vie.
          </p>

          <p className="leading-relaxed md:text-lg">
            Dans le cadre de ma formation en BUT MMI, j'ai réalisé un projet
            individuel de motion design dont l'objectif était de donner vie à
            une affiche touristique vectorielle à l'aide d'Adobe After Effects.
          </p>

          <p className="leading-relaxed md:text-lg">
            J'ai choisi une illustration représentant la côte amalfitaine, en
            Italie, pour ses couleurs vibrantes, son paysage méditerranéen et
            son esthétique vintage.
          </p>

          <h2 className="text-rose pt-4 font-serif text-3xl">
            Mon intention artistique
          </h2>

          <p className="leading-relaxed md:text-lg">
            J'ai souhaité faire découvrir progressivement le paysage en animant
            ses différents éléments : les maisons colorées, les nuages, les
            oiseaux, le bateau et les fleurs.
          </p>

          <p className="leading-relaxed md:text-lg">
            L'animation de la typographie vient compléter la composition et
            rythmer la découverte de la destination. Mon objectif était de créer
            une atmosphère vivante tout en respectant l'univers graphique de
            l'illustration originale.
          </p>

          {/* Informations techniques */}

          <div className="grid grid-cols-2 gap-6 pt-5 md:grid-cols-3">
            <div>
              <p className="text-xs tracking-wider uppercase">Logiciels</p>

              <p className="text-rose mt-2 font-medium">
                Illustrator
                <br />
                After Effects
              </p>
            </div>

            <div>
              <p className="text-xs tracking-wider uppercase">Durée</p>

              <p className="text-rose mt-2 font-medium">15 secondes</p>
            </div>

            <div>
              <p className="text-xs tracking-wider uppercase">Format</p>

              <p className="text-rose mt-2 font-medium">
                1080 × 1920 px
                <br />
                25 fps
              </p>
            </div>
          </div>

          <p className="text-blanc-rose/70 pt-3 text-sm">
            Projet universitaire — Réalisation individuelle
          </p>
        </Reveal>

        {/* Animation vidéo */}

        <Reveal className="flex flex-col items-center justify-center gap-4">
          <video
            src={video}
            autoPlay={!reduced}
            loop
            muted
            controls
            playsInline
            preload="metadata"
            aria-label="Animation de l'affiche Amalfi Coast"
            className="block max-h-[85svh] w-auto max-w-full object-contain"
          >
            Votre navigateur ne prend pas en charge la lecture de cette vidéo.
          </video>

          {/* Crédits */}

          <div className="text-blanc-rose/70 space-y-1 text-center text-xs">
            <p>
              Illustration originale issue de{" "}
              <a
                href="https://fr.freepik.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Freepik
              </a>
            </p>

            <p>Animation — Clélie Pradeau</p>
          </div>
        </Reveal>
      </section>
    </article>
  );
}

export default Projet2;
