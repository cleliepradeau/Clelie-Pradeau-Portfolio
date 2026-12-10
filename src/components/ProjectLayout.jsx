import { foldersUrl } from "../navigation.js";
function ProjectLayout({ project, children }) {
  const ink = ["#4B1118", "#A5425D", "#190300"].includes(project.color)
    ? "#FFF3F3"
    : "#4B1118";

  return (
    <main
      className="font-body min-h-svh"
      style={{
        backgroundColor: project.color,
        color: ink,
      }}
    >
      <a
        href={foldersUrl}
        aria-label="Retour aux dossiers"
        className="inline-block px-8 py-6 text-3xl transition-transform hover:-translate-x-1"
      >
        ←
      </a>

      <article className="px-8 pb-12 md:px-16">{children}</article>
    </main>
  );
}

export default ProjectLayout;
