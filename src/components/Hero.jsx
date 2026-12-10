import { motion, useTransform } from "motion/react";

const folders = [
  {
    color: "#A5425D",
    path: "M57 66 Q58 43 86 45 L163 48 Q182 48 199 65 L246 86 L503 135 Q531 138 530 162 L523 337 Q522 363 495 362 L78 294 Q49 290 50 269Z",
  },
  {
    color: "#9C777B",
    path: "M57 162 Q56 137 84 134 L318 85 L359 69 Q370 64 384 65 L467 64 Q497 64 496 88 L491 320 Q491 345 465 347 L99 372 Q71 374 70 347Z",
  },
  {
    color: "#FF73A2",
    path: "M116 71 Q119 47 146 50 L225 57 Q240 58 253 69 L276 87 Q286 94 310 94 L490 106 Q519 108 516 133 L500 319 Q499 344 472 342 L134 307 Q108 304 108 280Z",
  },
  {
    color: "#FFF3F3",
    path: "M80 91 Q80 69 109 69 H194 Q209 69 225 80 L242 91 Q251 95 264 95 H454 Q484 95 484 120 V307 Q484 332 454 332 H109 Q80 332 80 309Z",
  },
];

function BigFolder({ folder, index, progress, reduced }) {
  const start = (3 - index) * 0.025;

  // Progression de la chute
  const fall = useTransform(progress, [start, start + 0.38], [0, 1]);

  // Déplacement et rotation avec accélération
  const y = useTransform(fall, (p) => 700 * p * p);

  const rotate = useTransform(fall, (p) => (index % 2 ? -25 : 25) * p * p);

  return (
    <motion.g style={reduced ? {} : { y, rotate, originX: 0.5, originY: 0.5 }}>
      <path d={folder.path} fill={folder.color} />

      {index === 3 && (
        <>
          <text
            x="282"
            y="240"
            textAnchor="middle"
            fontSize="108"
            className="font-title fill-bordeaux"
          >
            Portfolio
          </text>

          <text
            x="114"
            y="304"
            fontSize="14"
            className="fill-bordeaux font-bold"
          >
            <tspan x="114">CLÉLIE</tspan>
            <tspan x="114" dy="13">
              PRADEAU
            </tspan>
          </text>
        </>
      )}
    </motion.g>
  );
}

function Hero({ progress, reduced }) {
  return (
    <section
      className={`${reduced ? "relative" : "absolute inset-0"} bg-bordeaux flex h-svh items-center justify-center overflow-hidden`}
    >
      <h1 className="sr-only">Portfolio — Clélie Pradeau</h1>

      <svg
        viewBox="0 0 576 410"
        className="max-h-svh w-full max-w-[1400px] overflow-visible"
        aria-hidden="true"
      >
        {folders.map((folder, index) => (
          <BigFolder
            key={index}
            folder={folder}
            index={index}
            progress={progress}
            reduced={reduced}
          />
        ))}
      </svg>
    </section>
  );
}

export default Hero;
