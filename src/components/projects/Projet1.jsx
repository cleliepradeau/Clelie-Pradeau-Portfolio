import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import bucketFace from "../../assets/UGCmiam/Bucket-face.png";
import bucketDos from "../../assets/UGCmiam/Bucket-dos.png";
import canetteFace from "../../assets/UGCmiam/canette-face.png";
import canetteDos from "../../assets/UGCmiam/canette-dos.png";

import logoBlanc from "../../assets/UGCmiam/logo-blanc.png";
import logoJaune from "../../assets/UGCmiam/logo-jaune.png";
import logoRouge from "../../assets/UGCmiam/logo-rouge.png";

// Informations du dossier

export const project = {
  slug: "projet1",
  name: "UGC Miam",
  color: "var(--color-rose)",
  textColor: "var(--color-bordeaux)",
  scriptColor: "var(--color-blanc-rose)",
};

// Récupération automatique des mockups

const files = import.meta.glob("../../assets/UGCmiam/mockup-*", {
  eager: true,
  query: "?url",
  import: "default",
});

const mockups = Object.entries(files).map(([path, src]) => ({
  name: path.split("/").pop().toLowerCase(),
  src,
}));

const bucketMockups = mockups
  .filter((image) => /^mockup-(buket|bucket)/.test(image.name))
  .sort(
    (a, b) => Number(b.name.includes("face")) - Number(a.name.includes("face")),
  );

const canetteMockups = mockups
  .filter((image) => image.name.startsWith("mockup-canette"))
  .sort(
    (a, b) => Number(b.name.includes("face")) - Number(a.name.includes("face")),
  );

// Animation d'apparition au scroll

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

// Image cliquable avec agrandissement

function Visuel({ src, alt, className = "" }) {
  const dialog = useRef(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label={`Agrandir : ${alt}`}
        className="block w-full min-w-0 cursor-zoom-in"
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
        className="bg-ugc-creme backdrop:bg-noir/85 fixed inset-0 m-auto max-h-[94dvh] w-fit max-w-[94vw] overflow-visible p-2"
      >
        <button
          type="button"
          onClick={() => dialog.current.close()}
          aria-label="Fermer l'image"
          autoFocus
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

function Projet1() {
  return (
    <article className="text-noir mx-auto w-full max-w-[1800px] px-5 md:px-12">
      {/* 00 — INTRODUCTION */}

      <section className="flex min-h-svh flex-col items-center justify-center gap-6 py-10 text-center">
        <Reveal className="space-y-3">
          <p className="text-sm tracking-widest uppercase">
            Identité visuelle — Packaging
          </p>

          <h1 className="text-bordeaux font-serif text-7xl md:text-9xl">
            UGC Miam
          </h1>

          <p className="text-bordeaux text-xl md:text-2xl">
            Quand le cinéma devient gourmand.
          </p>
        </Reveal>

        {/* Mockups principaux */}

        <Reveal className="grid w-full max-w-5xl grid-cols-2 items-center gap-4 md:gap-8">
          <Visuel
            src={bucketMockups[0]?.src ?? bucketFace}
            alt="Sweet Kiss Popcorn"
            className="max-h-[50svh]"
          />

          <Visuel
            src={canetteMockups[0]?.src ?? canetteFace}
            alt="Thé du Désert"
            className="max-h-[50svh]"
          />
        </Reveal>

        <Reveal>
          <p className="text-bordeaux text-sm">
            Projet universitaire — BUT MMI
          </p>
        </Reveal>

        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-bordeaux text-3xl motion-reduce:hidden"
        >
          ↓
        </motion.span>
      </section>
      {/* 01 — PRÉSENTATION ET IDENTITÉ VISUELLE */}

      <section className="grid min-h-svh items-center gap-8 py-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
        {/* Texte de présentation */}
        <Reveal className="space-y-5">
          <p className="text-sm tracking-widest uppercase">
            Le concept & l'identité visuelle
          </p>

          <h2 className="text-bordeaux font-serif text-5xl md:text-6xl">
            Une identité gourmande
          </h2>

          <p className="leading-relaxed md:text-lg">
            Dans le cadre de ma formation en BUT MMI, j'ai imaginé UGC Miam, une
            identité visuelle dédiée à une gamme de produits alimentaires pour
            les cinémas UGC.
          </p>

          <p className="leading-relaxed md:text-lg">
            L'objectif était d'associer le cinéma à la gourmandise à travers des
            produits inspirés de différents genres cinématographiques.
          </p>

          <p className="leading-relaxed md:text-lg">
            J'ai choisi de m'éloigner de l'identité institutionnelle d'UGC pour
            créer un univers plus ludique et sensoriel. Les formes organiques du
            logo évoquent la bouche, la gourmandise et le plaisir de manger.
          </p>

          <p className="text-bordeaux pt-2 text-sm font-medium">
            Projet universitaire — Direction artistique, branding et packaging.
          </p>
        </Reveal>

        {/* Logos et univers graphique */}

        <Reveal className="space-y-8">
          {/* Déclinaisons du logo */}

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-ugc-rouge flex aspect-square items-center justify-center p-3 md:p-6">
              <Visuel src={logoBlanc} alt="Logo UGC Miam blanc" />
            </div>

            <div className="bg-ugc-creme flex aspect-square items-center justify-center p-3 md:p-6">
              <Visuel src={logoRouge} alt="Logo UGC Miam rouge" />
            </div>

            <div className="bg-ugc-noir flex aspect-square items-center justify-center p-3 md:p-6">
              <Visuel src={logoJaune} alt="Logo UGC Miam jaune" />
            </div>
          </div>

          {/* Palette de couleurs */}

          <div className="grid grid-cols-4 gap-3">
            {[
              {
                color: "bg-ugc-rouge",
                name: "Rouge cerise",
              },
              {
                color: "bg-ugc-jaune",
                name: "Jaune sable",
              },
              {
                color: "bg-ugc-creme",
                name: "Crème",
              },
              {
                color: "bg-ugc-noir",
                name: "Noir",
              },
            ].map((item) => (
              <div key={item.name}>
                <div className={`h-16 md:h-24 ${item.color}`} />

                <p className="mt-2 text-xs md:text-sm">{item.name}</p>
              </div>
            ))}
          </div>

          {/* Typographies */}

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p
                className="text-6xl md:text-8xl"
                style={{
                  fontFamily: "Amiri, Georgia, serif",
                }}
              >
                Aa
              </p>

              <p className="mt-2 text-lg font-medium">Amiri</p>

              <p className="text-sm">Nom des produits</p>
            </div>

            <div>
              <p
                className="text-6xl md:text-8xl"
                style={{
                  fontFamily: "Arial, sans-serif",
                }}
              >
                Aa
              </p>

              <p className="mt-2 text-lg font-medium">Arial</p>

              <p className="text-sm">Informations secondaires</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 02 — SWEET KISS POPCORN */}

      <section className="grid min-h-svh items-center gap-8 py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        {/* Texte et packaging à plat */}

        <Reveal className="space-y-4">
          <p className="text-sm tracking-widest uppercase">
            Le cinéma romantique
          </p>

          <h2 className="text-bordeaux font-serif text-5xl md:text-6xl">
            Sweet Kiss Popcorn
          </h2>

          <p className="text-xl font-medium">Rose et vanille</p>

          <p className="leading-relaxed md:text-lg">
            Inspiré du cinéma romantique, ce packaging propose un univers doux
            et sentimental. Le rouge cerise évoque la passion et la gourmandise,
            tandis que le blanc cassé apporte de la légèreté.
          </p>

          <p className="leading-relaxed md:text-lg">
            Les petits cœurs rappellent l'univers spontané des carnets amoureux
            et renforcent la dimension affective du produit.
          </p>

          {/* Packaging à plat */}

          <div className="grid grid-cols-2 items-center gap-4 pt-4">
            <Visuel
              src={bucketFace}
              alt="Packaging Sweet Kiss Popcorn recto"
              className="max-h-[36svh]"
            />

            <Visuel
              src={bucketDos}
              alt="Packaging Sweet Kiss Popcorn verso"
              className="max-h-[36svh]"
            />
          </div>

          <p className="text-center text-xs">Packaging — Recto et verso</p>
        </Reveal>

        {/* Grands mockups du popcorn */}

        <Reveal className="grid grid-cols-2 items-center gap-3 md:gap-5">
          {bucketMockups.map((image) => (
            <Visuel
              key={image.name}
              src={image.src}
              alt={`Sweet Kiss Popcorn — ${
                image.name.includes("face") ? "Recto" : "Verso"
              }`}
              className="max-h-[80svh]"
            />
          ))}
        </Reveal>
      </section>

      {/* 03 — THÉ DU DÉSERT */}

      <section className="grid min-h-svh items-center gap-8 py-10 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
        {/* Grands mockups de la canette */}

        <Reveal className="order-2 grid grid-cols-2 items-center gap-3 md:order-1 md:gap-5">
          {canetteMockups.map((image) => (
            <Visuel
              key={image.name}
              src={image.src}
              alt={`Thé du Désert — ${
                image.name.includes("face") ? "Recto" : "Verso"
              }`}
              className="max-h-[80svh]"
            />
          ))}
        </Reveal>

        {/* Texte et packaging à plat */}

        <Reveal className="order-1 space-y-4 md:order-2">
          <p className="text-sm tracking-widest uppercase">Le cinéma western</p>

          <h2 className="text-bordeaux font-serif text-5xl md:text-6xl">
            Thé du Désert
          </h2>

          <p className="text-xl font-medium">Menthe et citron vert</p>

          <p className="leading-relaxed md:text-lg">
            Inspiré de l'univers du western, Thé du Désert joue sur le contraste
            entre la chaleur du désert et la fraîcheur du thé glacé.
          </p>

          <p className="leading-relaxed md:text-lg">
            Les teintes sable, les formes ondulées et les pictogrammes
            minimalistes évoquent les paysages désertiques tout en conservant
            une cohérence avec l'identité d'UGC Miam.
          </p>

          {/* Packaging à plat */}

          <div className="grid grid-cols-2 items-center gap-4 pt-4">
            <Visuel
              src={canetteFace}
              alt="Packaging Thé du Désert recto"
              className="max-h-[36svh]"
            />

            <Visuel
              src={canetteDos}
              alt="Packaging Thé du Désert verso"
              className="max-h-[36svh]"
            />
          </div>

          <p className="text-center text-xs">Packaging — Recto et verso</p>
        </Reveal>
      </section>

      {/* 04 — MARKETING ALTERNATIF */}

      <section className="grid min-h-svh items-center gap-8 py-10 md:grid-cols-2 md:gap-16">
        {/* Titre */}

        <Reveal className="space-y-5">
          <p className="text-sm tracking-widest uppercase">
            Marketing alternatif
          </p>

          <h2 className="text-bordeaux font-serif text-6xl md:text-8xl">
            Au-delà du packaging
          </h2>

          <p className="text-bordeaux text-xl font-medium">
            Une expérience gourmande au cœur du cinéma.
          </p>
        </Reveal>

        {/* Explication du concept */}

        <Reveal className="space-y-5 leading-relaxed md:text-xl">
          <p>
            Pour accompagner le lancement d'UGC Miam, j'ai imaginé une opération
            de marketing expérientiel : l'installation de machines à popcorn
            géantes de cinq mètres de haut au sein des cinémas UGC.
          </p>

          <p>
            Activées grâce à un ticket de cinéma ou un QR code, elles
            permettraient aux spectateurs de découvrir des saveurs thématiques
            en lien avec les films.
          </p>

          <p>
            L'objectif serait de créer une expérience immersive, ludique et
            mémorable, prolongeant le plaisir du cinéma au-delà de la salle.
          </p>
        </Reveal>
      </section>
    </article>
  );
}

export default Projet1;
