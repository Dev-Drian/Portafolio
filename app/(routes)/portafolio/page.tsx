import type { Metadata } from "next";
import Contact from "@/components/contact";
import ProjectCard from "@/components/project-card";
import { projects } from "@/data";

export const metadata: Metadata = { title: "Proyectos" };

const PortafolioPage = () => (
  <>
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Proyectos</h1>
    <p className="mt-4 max-w-prose text-lg leading-relaxed text-tenue">
      Productos propios, sistemas internos y páginas para clientes.
    </p>

    <div className="mt-10 grid gap-x-10 gap-y-14 sm:mt-14 md:grid-cols-2">
      {projects.slice(0, 4).map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>

    <h2 className="mt-20 border-t border-linea pt-10 text-2xl font-bold sm:text-3xl">
      Más trabajos
    </h2>
    <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {projects.slice(4).map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>

    <Contact />
  </>
);

export default PortafolioPage;
