import type { Metadata } from "next";
import Contact from "@/components/contact";
import { serviceData, techStack } from "@/data";

export const metadata: Metadata = { title: "Servicios" };

const ServicesPage = () => (
  <>
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Servicios</h1>
    <p className="mt-4 max-w-prose text-lg leading-relaxed text-tenue">
      Puedo hacer el proyecto completo o entrar a una parte de uno que ya existe.
    </p>

    <ul className="mt-10 grid border-t border-linea sm:mt-14 md:grid-cols-2 md:gap-x-16">
      {serviceData.map(({ icon, title, description, tags }) => (
        <li key={title} className="flex gap-5 border-b border-linea py-8">
          <span className="mt-1 shrink-0 text-ocre">{icon}</span>
          <div>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2 max-w-prose leading-relaxed text-tenue">{description}</p>
            <p className="mt-3 text-sm text-mar">{tags.join(", ")}</p>
          </div>
        </li>
      ))}
    </ul>

    <section className="mt-16 sm:mt-20">
      <h2 className="text-2xl font-bold sm:text-3xl">Tecnologías que uso</h2>
      <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {techStack.map(({ name, items }) => (
          <div key={name}>
            <dt className="font-semibold">{name}</dt>
            <dd className="mt-2 leading-relaxed text-tenue">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>

    <Contact />
  </>
);

export default ServicesPage;
