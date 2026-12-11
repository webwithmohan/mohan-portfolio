import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./motion-primitives";

export function About() {
  const reduce = useReducedMotion();
  return (
    <section id="about" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Half developer, half designer."
          description="Small enough to care about every pixel, curious enough to learn whatever the project needs."
        />
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5]">
              {/* Animated gradient frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-[2px] overflow-hidden rounded-[2.1rem]"
              >
                <div className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,var(--brand-indigo),var(--brand-cyan),var(--brand-pink),var(--brand-indigo))]" />
              </div>
              <div
                role="img"
                aria-label={`Profile photo placeholder for ${profile.name}`}
                className="relative flex size-full flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-card"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-br from-brand-indigo/25 via-transparent to-brand-pink/25"
                />
                <span className="relative font-display text-[9rem] leading-none font-bold text-gradient">
                  {profile.name.charAt(0)}
                </span>
                <span className="relative mt-2 text-xs tracking-[0.3em] text-muted-foreground uppercase">
                  Photo coming soon
                </span>
              </div>
              <motion.div
                {...(reduce
                  ? {}
                  : {
                      animate: { y: [0, -10, 0] },
                      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const },
                    })}
                className="absolute -right-4 -bottom-5 flex items-center gap-2 rounded-2xl glass bg-background/70 px-4 py-3 text-sm font-medium sm:-right-8"
              >
                <Sparkles className="size-4 text-brand-cyan" aria-hidden="true" />
                {profile.age} years old
              </motion.div>
              <motion.div
                {...(reduce
                  ? {}
                  : {
                      animate: { y: [0, 10, 0] },
                      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
                    })}
                className="absolute -top-5 -left-4 flex items-center gap-2 rounded-2xl glass bg-background/70 px-4 py-3 text-sm font-medium sm:-left-8"
              >
                <MapPin className="size-4 text-brand-pink" aria-hidden="true" />
                {profile.location}
              </motion.div>
            </div>
          </Reveal>

          <div>
            {profile.bio.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? "text-xl leading-relaxed text-pretty text-foreground sm:text-2xl"
                      : "mt-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {profile.facts.map((fact, i) => (
                <Reveal key={fact.label} delay={0.1 + i * 0.06}>
                  <div className="h-full rounded-2xl glass p-5">
                    <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 font-display text-lg font-semibold">{fact.value}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
