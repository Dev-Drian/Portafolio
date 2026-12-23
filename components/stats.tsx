import { stats } from "@/data";

const Stats = () => (
  <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-linea py-8 sm:mt-12 md:grid-cols-4">
    {stats.map(({ value, label }) => (
      <div key={label} className="flex flex-col-reverse justify-end">
        <dt className="mt-1 text-tenue">{label}</dt>
        <dd className="text-4xl font-bold tabular-nums sm:text-5xl">{value}</dd>
      </div>
    ))}
  </dl>
);

export default Stats;
