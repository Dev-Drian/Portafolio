import { experience } from "@/data";

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

// "Oct 2022" -> 2022.75. Sin fecha de fin es un trabajo actual: llega hasta el día de la compilación.
const toYear = (date: string) => {
  const [month, year] = date.split(" ");
  return Number(year) + MONTHS.indexOf(month) / 12;
};
const today = new Date();
const NOW = today.getFullYear() + (today.getMonth() + 1) / 12;
const START = Math.floor(Math.min(...experience.map((item) => toYear(item.start))));
const position = (year: number) => ((year - START) / (NOW - START)) * 100;
const years = Array.from({ length: Math.ceil(NOW) - START }, (_, i) => START + i);

const Timeline = () => (
  <>
    <section aria-labelledby="escala" className="mt-16 sm:mt-20">
      <h2 id="escala" className="text-2xl font-bold sm:text-3xl">
        De {START} a hoy
      </h2>
      <p className="mt-2 max-w-prose text-tenue">
        Cada barra dura lo que duró el trabajo. Toca una para leer el detalle.
      </p>

      <div className="mt-8 md:grid md:grid-cols-[13rem_1fr]">
        <div className="relative h-7 text-sm text-tenue md:col-start-2" aria-hidden="true">
          {years.map((year) => (
            <span key={year} className="absolute tabular-nums" style={{ left: `${position(year)}%` }}>
              {year}
            </span>
          ))}
        </div>

        {experience.map(({ id, company, start, end, isEducation }) => {
          const left = position(toYear(start));
          const right = end ? position(toYear(end) + 1 / 12) : 100;
          return (
            <a
              key={id}
              href={`#trabajo-${id}`}
              className="group block py-2 md:col-span-2 md:grid md:grid-cols-subgrid md:items-center"
            >
              <span className="mb-1.5 block font-semibold group-hover:text-ocre md:mb-0">
                {company}
                <span className="sr-only">
                  , de {start} a {end ?? "hoy"}
                </span>
              </span>
              <span className="relative block h-6 bg-panel md:h-8">
                <span
                  className={`absolute inset-y-0 rounded-sm ${isEducation ? "bg-mar" : "bg-ocre"}`}
                  style={{ left: `${left}%`, width: `${right - left}%` }}
                />
              </span>
            </a>
          );
        })}
      </div>

      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-tenue">
        <span>
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-ocre" />
          Trabajo
        </span>
        <span>
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-mar" />
          Estudio
        </span>
      </p>
    </section>

    <ol className="mt-16 sm:mt-20">
      {[...experience].reverse().map(({ id, role, company, place, description, start, end }) => (
        <li
          key={id}
          id={`trabajo-${id}`}
          className="scroll-mt-20 border-t border-linea py-8 target:border-ocre md:grid md:grid-cols-[13rem_1fr] md:py-10"
        >
          <p className={end ? "text-tenue" : "font-semibold text-ocre"}>
            {start} a {end ?? "hoy"}
          </p>
          <div className="mt-2 md:mt-0">
            <h3 className="text-xl font-bold sm:text-2xl">{role}</h3>
            <p className="mt-1 text-tenue">
              {company}, {place}
            </p>
            <p className="mt-4 max-w-prose leading-relaxed">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  </>
);

export default Timeline;
