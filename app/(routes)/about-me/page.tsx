import type { Metadata } from "next";
import Contact from "@/components/contact";
import Stats from "@/components/stats";
import Timeline from "@/components/timeline";

export const metadata: Metadata = { title: "Trayectoria" };

const PageAboutMe = () => (
  <>
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Trayectoria</h1>
    <p className="mt-4 max-w-prose text-lg leading-relaxed text-tenue">
      He trabajado para empresas de Colombia y Estados Unidos, casi siempre en sistemas que la gente
      usa todos los días para hacer su trabajo.
    </p>
    <Stats />
    <Timeline />
    <Contact />
  </>
);

export default PageAboutMe;
