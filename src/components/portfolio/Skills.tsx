import { motion } from "framer-motion";
import { Code2, Palette, Server, Wrench } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { Counter, Reveal, SectionHeading, TiltCard } from "./motion-primitives";

const groupIcons = [Code2, Server, Palette, Wrench];

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit I reach for."
          description="A focused set of tools I know well, rather than a long list I've only touched once."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => {
            const Icon = groupIcons[gi % groupIcons.length] ?? Code2;
            return (
              <Reveal key={group.title} delay={gi * 0.08} className="h-full">
                <TiltCard max={4}>
                  <article className="relative p-7 sm:p-9">
                    <div className="flex items-start gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
                        <Icon className="size-5.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-2xl font-semibold">{group.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{group.blurb}</p>
                      </div>
                    </div>
                    <ul className="mt-8 space-y-5">
                      {group.skills.map((skill, si) => (
                        <li key={skill.name}>
                          <div className="mb-2 flex items-baseline justify-between text-sm">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-muted-foreground">
                              <Counter value={skill.level} suffix="%" />
                            </span>
                          </div>
                          <div
                            role="progressbar"
                            aria-label={`${skill.name} proficiency`}
                            aria-valuenow={skill.level}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="h-2 overflow-hidden rounded-full bg-foreground/10"
                          >
                            <motion.div
                              className="h-full origin-left rounded-full bg-gradient-brand"
                              style={{ width: `${skill.level}%` }}
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, margin: "-40px" }}
                              transition={{
                                duration: 1.4,
                                delay: 0.2 + si * 0.12,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
