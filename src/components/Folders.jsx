import FolderCard from "./cards/FolderCard.jsx";

// Positions pour 4 projets maximum
const smallPositions = [
  { x: 22, y: 22 },
  { x: 78, y: 20 },
  { x: 22, y: 78 },
  { x: 78, y: 80 },
];

// Positions pour 5 à 10 projets
const largePositions = [
  { x: 10, y: 22 },
  { x: 85, y: 14 },
  { x: 10, y: 84 },
  { x: 88, y: 78 },
  { x: 33, y: 12 },
  { x: 63, y: 85 },
  { x: 57, y: 18 },
  { x: 16, y: 52 },
  { x: 87, y: 47 },
  { x: 36, y: 75 },
];

function Folders({ projects, progress, reduced }) {
  const personal = {
    slug: "clelie",
    name: "Clélie Pradeau",
    color: "#FFF3F3",
  };

  const folders = [...projects, personal];

  const isSmall = projects.length <= 4;

  const positions = isSmall ? smallPositions : largePositions;

  return (
    <section
      className={`${reduced ? "relative min-h-svh" : "absolute inset-0"} pointer-events-none flex items-center justify-center p-6`}
    >
      <div className="relative grid w-full max-w-[1400px] grid-cols-3 gap-3 md:block md:h-[85svh]">
        {folders.map((project, index) => {
          const isPersonal = project.slug === "clelie";

          const position = isPersonal
            ? { x: 50, y: 50 }
            : positions[index % positions.length];

          return (
            <div
              key={project.slug}
              className={`flex justify-center md:absolute md:-translate-x-1/2 md:-translate-y-1/2 ${
                isSmall ? "md:w-[22%]" : "md:w-[17%]"
              }`}
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
              }}
            >
              <FolderCard
                project={project}
                index={index}
                total={folders.length}
                progress={progress}
                reduced={reduced}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Folders;
