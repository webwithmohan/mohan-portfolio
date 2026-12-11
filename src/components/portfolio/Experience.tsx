import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, Users } from "lucide-react";
import { useRef } from "react";
import { timeline } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./motion-primitives";

const kindIcons: Record<string, typeof Briefcase> = {
  Work: Briefcase,
  Education: GraduationCap,
  Community: Users,
};

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Experience & Education"
          title="The story so far."
          description="Work, study and community, newest first."
        />
        <ol ref={ref} className="relative space-y-8 pl-14 sm:pl-20">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-5 w-px bg-border sm:left-7">
            <motion.div
              className="size-full origin-top bg-linear-to-b from-brand-indigo via-brand-cyan to-brand-pink"
              style={{ scaleY }}
            />
          </div>
          {timeline.map((item, i) => {
            const Icon = kindIcons[item.kind] ?? Briefcase;
            return (
              <li key={item.title} className="relative">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                  className="absolute top-5 -left-14 grid size-10 place-items-center rounded-full border border-glass-border bg-background text-brand-cyan sm:-left-20 sm:size-14"
                >
                  <Icon className="size-4.5 sm:size-5.5" />
                </motion.span>
                <Reveal delay={Math.min(i, 2) * 0.05}>
                  <article className="rounded-3xl glass p-6 transition-colors duration-300 hover:border-brand-indigo/40 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="rounded-full bg-gradient-brand px-3 py-1 font-semibold text-primary-foreground">
                        {item.kind}
                      </span>
                      <span className="tracking-[0.15em] text-muted-foreground uppercase">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold sm:text-2xl">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
