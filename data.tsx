import {
  BriefcaseBusiness,
  Cloud,
  FolderOpen,
  Github,
  Home,
  Layers,
  Layout,
  Linkedin,
  Server,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";

export const whatsappUrl =
  "https://wa.me/573248014858?text=Hola%20Adrian%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo";

export const socialNetworks = [
  {
    id: 1,
    name: "LinkedIn",
    logo: <Linkedin size={20} />,
    src: "https://www.linkedin.com/in/adrian-castro-241857149/",
  },
  {
    id: 2,
    name: "GitHub",
    logo: <Github size={20} />,
    src: "https://github.com/Dev-Drian",
  },
];

export const itemsNavbar = [
  { id: 1, title: "Inicio", icon: <Home size={20} />, link: "/" },
  { id: 2, title: "Proyectos", icon: <FolderOpen size={20} />, link: "/portafolio" },
  { id: 3, title: "Servicios", icon: <Wrench size={20} />, link: "/services" },
  { id: 4, title: "Trayectoria", icon: <BriefcaseBusiness size={20} />, link: "/about-me" },
];

export const stats = [
  { value: "+4", label: "años de experiencia" },
  { value: "+18", label: "proyectos finalizados" },
  { value: "+25", label: "clientes atendidos" },
  { value: "2", label: "países: Colombia y Estados Unidos" },
];

export interface Experience {
  id: number;
  role: string;
  company: string;
  place: string;
  description: string;
  start: string;
  end?: string; // sin fecha de fin = trabajo actual
  isEducation?: boolean;
}

export const experience: Experience[] = [
  {
    id: 1,
    role: "Ingeniería de Sistemas",
    company: "Tecnológico Comfenalco",
    place: "Cartagena, Colombia",
    description:
      "Formación profesional en desarrollo de software, bases de datos, arquitectura de sistemas y metodologías ágiles.",
    start: "Ene 2021",
    end: "Dic 2025",
    isEducation: true,
  },
  {
    id: 2,
    role: "Analista desarrollador",
    company: "Comfenalco",
    place: "Cartagena, Colombia",
    description:
      "Participé en el desarrollo de aplicaciones académicas. Implementé tableros de control y optimicé consultas en base de datos para mejorar la toma de decisiones de la institución.",
    start: "Ene 2022",
    end: "Mar 2025",
  },
  {
    id: 3,
    role: "Líder de desarrollo full stack",
    company: "Limo Partner",
    place: "Estados Unidos",
    description:
      "Lideré el diseño, desarrollo y evolución de un CRM a medida que centraliza la operación de la compañía, con mensajería y notificaciones en tiempo real. Logré un 40% de mejora en el proceso productivo y un 30% en el rendimiento de los servicios.",
    start: "Oct 2022",
    end: "Dic 2025",
  },
  {
    id: 4,
    role: "Desarrollador full stack",
    company: "Cotecmar",
    place: "Cartagena, Colombia",
    description:
      "Desarrollo de soluciones institucionales. Implementé tableros de seguimiento y optimicé consultas complejas en base de datos para procesos administrativos.",
    start: "Jul 2025",
  },
  {
    id: 5,
    role: "Desarrollador full stack",
    company: "Saroa SAS",
    place: "Cartagena, Colombia",
    description:
      "Desarrollo soluciones para la gestión de planes y el control de alimentación en entidades públicas (Ministerio de Educación), con trazabilidad de la información. Contribuyo a mejorar la arquitectura del sistema.",
    start: "Nov 2025",
  },
];

export const serviceData = [
  {
    icon: <Server />,
    title: "Desarrollo backend",
    description:
      "APIs, integraciones y arquitecturas que aguantan crecer, con atención a la seguridad y el rendimiento.",
    tags: ["Laravel", "NestJS", ".NET", "Node.js", "Spring Boot"],
  },
  {
    icon: <Layout />,
    title: "Desarrollo frontend",
    description: "Interfaces modernas y accesibles que funcionan bien en el celular y en el computador.",
    tags: ["React", "Next.js", "Vue.js", "Angular"],
  },
  {
    icon: <Layers />,
    title: "Aplicaciones completas",
    description: "Aplicaciones web de principio a fin, desde la base de datos hasta la pantalla.",
    tags: ["Laravel + Vue", "React + Node", "Next.js + NestJS"],
  },
  {
    icon: <Cloud />,
    title: "Nube y despliegue",
    description: "Servidores, contenedores y publicación automática de cada versión nueva.",
    tags: ["Docker", "Azure", "GitHub Actions", "Linux"],
  },
  {
    icon: <Workflow />,
    title: "Automatización de procesos",
    description: "Conecto tus sistemas para que las tareas repetitivas se hagan solas.",
    tags: ["n8n", "Make", "Zapier", "APIs", "Webhooks"],
  },
  {
    icon: <Users />,
    title: "Gestión ágil de proyectos",
    description: "Planeación, estimación y entregas cortas para que veas avances desde el comienzo.",
    tags: ["Scrum", "Kanban", "Jira", "Git Flow"],
  },
];

export const techStack = [
  { name: "Backend", items: ["Laravel", "NestJS", ".NET", "Node.js"] },
  { name: "Frontend", items: ["React", "Next.js", "Vue.js", "TypeScript"] },
  { name: "Bases de datos", items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Redis"] },
  { name: "Nube", items: ["Docker", "Kubernetes", "AWS", "Azure"] },
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  url?: string;
}

// Los tres primeros salen en el inicio; los cuatro primeros, en grande en Proyectos.
export const projects: Project[] = [
  {
    title: "Cierra",
    image: "/proyectos/cierra.webp",
    url: "https://cierra.lat",
    description:
      "Asistente con IA que atiende a los clientes de un negocio por WhatsApp, Instagram y web. Responde con sus precios, agenda citas y cobra. Es un producto propio y está en producción.",
    tags: ["React", "Node.js", "CouchDB", "IA"],
  },
  {
    title: "GEOrankPro",
    image: "/proyectos/georankpro.webp",
    url: "https://app.georankpro.com",
    description:
      "Plataforma de marketing para negocios locales y agencias: diagnóstico del negocio, Google Ads, posiciones en Maps, SEO y contenido en un solo lugar.",
    tags: ["Next.js", "Laravel", "SEO", "Google Ads"],
  },
  {
    title: "NewsletterForge",
    image: "/proyectos/newsletterforge.webp",
    description:
      "Herramienta para agencias: la IA investiga y escribe cada sección del newsletter con sus fuentes, y una persona la aprueba antes de enviarlo.",
    tags: ["React", "Node.js", "SQLite", "IA"],
  },
  {
    title: "LimoPress",
    image: "/proyectos/limopress.webp",
    url: "https://app.limopress.com",
    description:
      "Plataforma de marketing y SEO: blogs, páginas de aterrizaje, campañas y análisis de posicionamiento desde un solo panel.",
    tags: ["Next.js", "Laravel", "SEO"],
  },
  {
    title: "CRM Limo Partner",
    image: "/proyectos/crm-limo.webp",
    url: "https://portal.crm.limo",
    description:
      "CRM completo para transporte ejecutivo: reservas, cotizaciones automáticas, notificaciones en tiempo real e integración con APIs externas.",
    tags: ["Laravel", "Vue.js", "APIs", "SEO"],
  },
  {
    title: "Quote Rides",
    image: "/proyectos/quoterides.webp",
    url: "https://quoterides.com",
    description:
      "Página y sistema de cotizaciones para un servicio de transporte premium, integrado con WordPress.",
    tags: ["JavaScript", "WordPress", "PHP"],
  },
  {
    title: "SIGE, ESAP",
    image: "/proyectos/esap.webp",
    url: "https://www.esap.edu.co/academia/estudiantes/",
    description:
      "Sistema de información de la Escuela Superior de Administración Pública. Gestiona personas, roles y procesos académicos.",
    tags: ["React", "Next.js", "SQL Server"],
  },
  {
    title: "SIGEPAE, Ministerio de Educación",
    image: "/proyectos/sigepae.webp",
    url: "https://sipae.gov.co",
    description:
      "Sistema de información del programa Alimentos para Aprender, con control y trazabilidad de la alimentación escolar.",
    tags: ["Angular", ".NET", "SQL Server"],
  },
  {
    title: "Elguedo & Asociados",
    image: "/proyectos/elguedo.webp",
    description:
      "Página para un bufete de abogados laboralistas en Cartagena, con WhatsApp y formulario de contacto.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
  },
  {
    title: "Nova",
    image: "/proyectos/nova.webp",
    description:
      "Portal de egresados con beneficios, eventos, posgrados, tarjeta profesional y bolsa de empleo.",
    tags: ["Laravel", "Livewire", "MySQL"],
  },
  {
    title: "TecnoPro",
    image: "/proyectos/tecnopro.webp",
    url: "https://tecnopro.tecnologicocomfenalco.edu.co/login",
    description:
      "Sistema para registrar los productos de investigación de una universidad y ver sus estadísticas por facultad y programa.",
    tags: ["Laravel", "Vue.js", "PostgreSQL"],
  },
  {
    title: "Livewire CountUp",
    url: "https://github.com/Dev-Drian/livewire-countUp",
    description:
      "Paquete de código abierto para Laravel que agrega contadores animados con Livewire y Alpine.js.",
    tags: ["Laravel", "Livewire", "Alpine.js"],
  },
];
