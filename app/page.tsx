import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/contact";
import ProjectCard from "@/components/project-card";
import { projects, whatsappUrl } from "@/data";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-8 md:grid-cols-[1fr_15rem] md:gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <Image
          src="/adrian.webp"
          priority
          width={720}
          height={900}
          alt="Adrian Castro"
          className="aspect-square w-32 rounded-lg object-cover object-[50%_30%] sm:w-44 md:order-last md:aspect-[4/5] md:w-full"
        />
        <div>
          <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Hago software a la medida para negocios
          </h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-tenue">
            Soy Adrian Castro, desarrollador full stack en Cartagena, Colombia. Llevo más de 4 años
            creando CRM, portales internos y asistentes con IA, desde la base de datos hasta la
            pantalla.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-ocre px-6 py-3.5 text-center font-semibold text-tinta hover:bg-niebla"
            >
              Escríbeme por WhatsApp
            </a>
            <Link
              href="/portafolio"
              className="rounded-md border border-linea px-6 py-3.5 text-center font-semibold hover:border-niebla"
            >
              Ver proyectos
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-20 sm:mt-28">
        <h2 className="text-2xl font-bold sm:text-3xl">Lo más reciente</h2>
        <div className="mt-8 grid gap-12 md:grid-cols-3 md:gap-8">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <Contact />
    </>
  );
}
