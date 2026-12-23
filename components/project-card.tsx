import Image from "next/image";
import type { Project } from "@/data";

const ProjectCard = ({ project }: { project: Project }) => {
  const { title, image, description, tags, url } = project;

  return (
    <article>
      {image && (
        <Image
          src={image}
          alt={`Pantalla de ${title}`}
          width={1200}
          height={675}
          className="mb-5 aspect-video w-full rounded-lg border border-linea object-cover object-top"
        />
      )}
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 max-w-prose leading-relaxed text-tenue">{description}</p>
      <p className="mt-3 text-sm text-mar">{tags.join(", ")}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-block py-2 font-semibold text-ocre underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {url.includes("github.com") ? "Ver código" : "Visitar sitio"}
          <span className="sr-only"> de {title}</span>
        </a>
      )}
    </article>
  );
};

export default ProjectCard;
