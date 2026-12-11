import { stats } from "@/data/portfolio";
import { Counter, Reveal } from "./motion-primitives";

export function Stats() {
  return (
    <section aria-label="Numbers" className="px-5 py-16 md:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] glass lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-indigo/15 via-brand-cyan/10 to-brand-pink/15"
          />
          {stats.map((stat) => (
            <div key={stat.label} className="relative flex flex-col-reverse px-4 py-10 text-center sm:py-14">
              <dt className="mt-3 text-xs tracking-[0.2em] text-muted-foreground uppercase sm:text-sm">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl font-bold text-gradient sm:text-5xl lg:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
