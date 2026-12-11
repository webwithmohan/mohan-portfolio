import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, TiltCard } from "./motion-primitives";

// Bento layout on large screens: one wide card, one tall-ish neighbour, then three across.
const spans = ["md:col-span-2 lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Projects() {
  return (
    <section id="projects" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've designed and built."
          description="A few favourites, each one designed in Figma first and then built end to end."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={(i % 3) * 0.08}
              className={cn("h-full", spans[i % spans.length])}
            >
              <TiltCard max={3}>
                <article className="flex h-full flex-col">
                  <div
                    className={cn(
                      "relative overflow-hidden",
                      i === 0 ? "aspect-[16/10] lg:aspect-[16/8]" : "aspect-[16/10]",
                    )}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-background/90 via-background/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span className="absolute top-4 left-4 rounded-full glass bg-background/50 px-3 py-1 text-xs font-medium">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="relative z-20 flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-glass-border bg-foreground/5 px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Live demo of ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-105"
                      >
                        Live demo
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Source code of ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-glass-border px-4 py-2 text-sm font-semibold transition-colors hover:border-brand-cyan/60"
                      >
                        <Github className="size-4" aria-hidden="true" />
                        Code
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
