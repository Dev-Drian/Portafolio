import { whatsappUrl } from "@/data";

const Contact = () => (
  <section className="mt-20 rounded-lg bg-ocre p-6 text-tinta sm:mt-28 sm:flex sm:items-center sm:justify-between sm:gap-10 sm:p-10">
    <div>
      <h2 className="text-2xl font-bold sm:text-3xl">¿Qué necesitas construir?</h2>
      <p className="mt-2 max-w-prose">
        Cuéntame qué tarea te quita más tiempo y te digo si se puede automatizar.
      </p>
    </div>
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="mt-6 block shrink-0 rounded-md bg-tinta px-6 py-3.5 text-center font-semibold text-niebla hover:bg-panel focus-visible:outline-tinta sm:mt-0"
    >
      Escríbeme por WhatsApp
    </a>
  </section>
);

export default Contact;
