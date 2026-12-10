import { projectUrl } from "../../navigation.js";
import { motion, useTransform } from "motion/react";

function FolderCard({ project, index, total, progress, reduced }) {
  const start = 0.25 + (index / Math.max(1, total - 1)) * 0.3;

  const fall = useTransform(
    progress,
    [start, start + 0.32, start + 0.36, start + 0.4],
    [-110, 0, -0.6, 0],
    {
      ease: [(p) => p * p, (p) => 1 - (1 - p) ** 2, (p) => p * p],
    },
  );

  const y = useTransform(fall, (p) => `${p}vh`);

  const rotation = [-9, 7, -13, 9, -16, 5][index % 6];

  const rotate = useTransform(
    progress,
    [start, start + 0.32],
    [rotation - 22, rotation],
  );

  const visibility = useTransform(progress, (p) =>
    p < start ? "hidden" : "visible",
  );

  const personal = project.slug === "clelie";

  const ink = ["#4B1118", "#A5425D", "#000000"].includes(project.color)
    ? "#FFF3F3"
    : "#4B1118";

  return (
    <motion.div
      style={reduced ? { rotate: rotation } : { y, rotate, visibility }}
      className="pointer-events-auto w-full max-w-[var(--folder-mobile)] sm:max-w-[var(--folder-desktop)]"
    >
      <motion.a
        href={projectUrl(project.slug)}
        whileHover={reduced ? undefined : { scale: 1.07 }}
        whileTap={reduced ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.16 }}
        className="block cursor-pointer"
      >
        <svg viewBox="0 0 140 92" className="w-full overflow-visible">
          <path
            fill={project.color}
            d="M0 12 Q0 2 10 2 H34 Q40 2 45 7 L50 10
               Q53 12 60 12 H130 Q140 12 140 22 V81
               Q140 91 130 91 H10 Q0 91 0 81 Z"
          />

          <text
            x="70"
            y="66"
            textAnchor="middle"
            fontSize={personal ? 18 : 20}
            fill={
              project.scriptColor ??
              (personal || ink === "#FFF3F3" ? "#FF73A2" : "#FFF3F3")
            }
            className="font-title"
          >
            {project.name}
          </text>

          <text
            x="70"
            y="74"
            textAnchor="middle"
            fontSize={personal ? 14 : 16}
            fill={project.textColor ?? ink}
            className="font-bold"
          >
            {project.name}
          </text>
        </svg>
      </motion.a>
    </motion.div>
  );
}

export default FolderCard;
