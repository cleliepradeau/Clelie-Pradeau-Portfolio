import { foldersUrl } from "./navigation.js";
import { useLayoutEffect, useRef } from "react";
import { useScroll, useReducedMotion } from "motion/react";
import Hero from "./components/Hero.jsx";
import Folders from "./components/Folders.jsx";
import ProjectLayout from "./components/ProjectLayout.jsx";
import AboutPage from "./components/AboutPage.jsx";

window.history.scrollRestoration = "manual";

const files = import.meta.glob("./components/projects/*.jsx", {
  eager: true,
});

const projects = Object.values(files)
  .map((file) => ({
    ...file.project,
    Page: file.default,
  }))
  .sort((a, b) => a.slug.localeCompare(b.slug, undefined, { numeric: true }));

function Home() {
  const scene = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ["start start", "end end"],
  });

  const returning = useRef(
    new URLSearchParams(window.location.search).has("dossiers") &&
      performance.getEntriesByType("navigation")[0]?.type !== "reload",
  );

  useLayoutEffect(() => {
    if (returning.current) {
      window.scrollTo(0, document.documentElement.scrollHeight);
      scrollYProgress.set(1);
    } else {
      window.scrollTo(0, 0);
      scrollYProgress.set(0);
    }

    // Supprimer le paramètre dossiers de l'URL
    const url = new URL(window.location.href);
    url.searchParams.delete("dossiers");
    window.history.replaceState(window.history.state, "", url);
  }, [scrollYProgress]);

  return (
    <main ref={scene} className={reducedMotion ? "" : "h-[calc(100svh+600px)]"}>
      <div
        className={reducedMotion ? "" : "sticky top-0 h-svh overflow-hidden"}
      >
        <Hero progress={scrollYProgress} reduced={reducedMotion} />

        <Folders
          projects={projects}
          progress={scrollYProgress}
          reduced={reducedMotion}
        />
      </div>
    </main>
  );
}

function App() {
  const slug = new URLSearchParams(window.location.search).get("projet");

  if (slug === "clelie") {
    return <AboutPage />;
  }

  const project = projects.find((item) => item.slug === slug);

  if (project) {
    const Page = project.Page;

    return (
      <ProjectLayout project={project}>
        <Page />
      </ProjectLayout>
    );
  }

  if (slug !== null) {
    return (
      <main className="text-blanc-rose p-10">
        Projet introuvable.
        <a href={foldersUrl}> ← Retour</a>
      </main>
    );
  }

  return <Home />;
}

export default App;
