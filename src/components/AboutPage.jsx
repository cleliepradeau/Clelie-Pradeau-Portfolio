import { foldersUrl } from "../navigation.js";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import avatar from "../assets/about/avatar 1.png";
import sac from "../assets/about/sac.png";
import photo from "../assets/about/photo.png";
import ordi from "../assets/about/ordi 1.png";
import deco from "../assets/about/217e592b3d597768047d86f7289cf99c.jpg";

// Mes inspirations

const interests = [
  {
    image: sac,
    title: "La mode",
    description:
      "J'aime les choses simples, les belles matières et les petits détails qui donnent du caractère à une tenue.",
    position: "lg:col-start-1 lg:row-start-1",
    rotation: -9,
    background: "bg-bordeaux",
    imageClass: "scale-125",
  },
  {
    image: photo,
    title: "Observer",
    description:
      "Une affiche dans la rue, une jolie lumière ou une association de couleurs... J'aime remarquer les petits détails qui passent parfois inaperçus.",
    position: "lg:col-start-1 lg:row-start-2",
    rotation: 6,
    background: "bg-prune",
    imageClass: "",
  },
  {
    image: ordi,
    title: "Toujours curieuse",
    description:
      "Je pourrais passer des heures sur Pinterest à découvrir de nouvelles idées, à enregistrer des inspirations et à imaginer mes prochains projets.",
    position: "lg:col-start-3 lg:row-start-1",
    rotation: 8,
    background: "bg-prune",
    imageClass: "scale-125",
  },
  {
    image: deco,
    title: "La décoration",
    description:
      "J'aime les intérieurs qui ont une personnalité, les objets originaux et les mélanges de couleurs et de matières.",
    position: "lg:col-start-3 lg:row-start-2",
    rotation: -6,
    background: "bg-bordeaux",
    imageClass: "",
  },
];

// Carte qui se retourne

function FlipCard({ item, index }) {
  const [flipped, setFlipped] = useState(false);
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`min-w-0 ${item.position}`}
      initial={reduced ? false : { opacity: 0, scale: 0.8, y: 30 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
        rotate: item.rotation,
      }}
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : 0.2 + index * 0.12,
      }}
    >
      <button
        type="button"
        aria-label={`${item.title} : ${item.description}`}
        aria-pressed={flipped}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            setFlipped(true);
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            setFlipped(false);
          }
        }}
        onClick={() => setFlipped((value) => !value)}
        onBlur={() => setFlipped(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setFlipped(false);
          }
        }}
        className="focus-visible:outline-bordeaux relative block h-48 w-full cursor-pointer focus-visible:outline-2 sm:h-60 lg:h-[clamp(190px,32svh,310px)]"
        style={{ perspective: "1000px" }}
      >
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{
            duration: reduced ? 0 : 0.6,
            ease: "easeInOut",
          }}
        >
          {/* RECTO — Image */}

          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
            style={{ backfaceVisibility: "hidden" }}
          >
            <img
              src={item.image}
              alt={item.title}
              draggable={false}
              className={`h-full w-full object-contain ${item.imageClass}`}
            />
          </div>

          {/* VERSO — Information */}

          <div
            aria-hidden="true"
            className={`text-blanc-rose absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center md:p-6 ${item.background}`}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <span className="font-title text-4xl">♡</span>

            <h2 className="text-xl font-bold md:text-2xl">{item.title}</h2>

            <p className="text-xs leading-relaxed md:text-sm">
              {item.description}
            </p>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
}

// Page personnelle

function AboutPage() {
  const reduced = useReducedMotion();

  return (
    <main className="bg-blanc-rose text-bordeaux relative min-h-svh overflow-x-hidden">
      {/* Retour aux dossiers */}

      <a
        href={foldersUrl}
        className="absolute top-6 left-6 z-20 text-sm font-medium hover:underline md:top-8 md:left-12"
      >
        ← Retour aux dossiers
      </a>

      {/* Composition principale */}

      <section className="mx-auto flex min-h-svh max-w-[1500px] flex-col justify-center px-6 pt-24 pb-12 md:px-12">
        <div className="grid grid-cols-2 items-center gap-x-6 gap-y-10 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-x-12 lg:gap-y-4">
          {/* Présentation centrale */}

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.7,
            }}
            className="relative z-10 col-span-2 flex flex-col items-center gap-4 text-center lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            {/* Avatar */}

            <motion.img
              src={avatar}
              alt="Avatar illustré de Clélie Pradeau"
              draggable={false}
              animate={reduced ? { y: 0 } : { y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: reduced ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="w-full max-w-[280px] object-contain lg:max-w-[350px]"
            />

            {/* Titre superposé */}

            <div className="relative">
              <p className="font-title text-rose relative z-10 text-5xl leading-none md:text-6xl">
                Enchantée !
              </p>

              <h1 className="text-bordeaux -mt-2 text-4xl font-bold tracking-tight md:text-5xl">
                Clélie Pradeau
              </h1>
            </div>

            {/* Texte de présentation */}

            <p className="text-sm font-medium tracking-widest uppercase">
              Étudiante en BUT MMI
            </p>

            <div className="text-noir max-w-md space-y-3 text-sm leading-relaxed md:text-base">
              <p>
                Moi, c'est Clélie ! Créative et curieuse, j'aime imaginer, créer
                et donner vie à des univers visuels.
              </p>

              <p>
                Je m'intéresse particulièrement au graphisme, à la direction
                artistique, au webdesign et au motion design.
              </p>

              <p>
                En dehors de mes projets, je puise mon inspiration dans la mode,
                la décoration, les couleurs et les petits détails du quotidien.
              </p>
            </div>

            <p className="font-title text-prune text-3xl">
              Bienvenue dans mon univers ♡
            </p>
          </motion.div>

          {/* Images autour de l'avatar */}

          {interests.map((item, index) => (
            <FlipCard key={item.title} item={item} index={index} />
          ))}
        </div>

        {/* Indication d'interaction */}

        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduced ? 0 : 0.6,
            delay: reduced ? 0 : 0.9,
          }}
          className="text-prune mt-10 text-center text-xs"
        >
          <span className="hidden lg:inline">
            Pssst... survole les images pour en découvrir un peu plus sur moi.
          </span>

          <span className="lg:hidden">
            Pssst... touche les images pour en découvrir un peu plus sur moi.
          </span>
        </motion.p>
      </section>
    </main>
  );
}

export default AboutPage;
