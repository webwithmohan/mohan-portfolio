import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./motion-primitives";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = testimonials.length;
  const current = testimonials[index];

  // Decided after mount: autoplay never starts for visitors who prefer reduced motion.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => window.clearInterval(id);
  }, [playing, count]);

  const go = (next: number) => {
    setPlaying(false);
    setIndex((next + count) % count);
  };

  return (
    <section aria-label="Testimonials" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Kind words" title="What people say." />
        <Reveal>
          <div className="relative rounded-[2rem] glass p-8 sm:p-14">
            <Quote
              aria-hidden="true"
              className="absolute top-8 right-8 size-14 text-brand-indigo/30 sm:size-20"
            />
            <div className="min-h-[18rem] sm:min-h-[15rem]" aria-live={playing ? "off" : "polite"}>
              <AnimatePresence mode="wait">
                {current ? (
                  <motion.figure
                    key={index}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <blockquote className="font-display text-xl leading-snug text-pretty sm:text-3xl">
                      “{current.quote}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-lg font-bold text-primary-foreground"
                      >
                        {current.name.charAt(0)}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{current.name}</span>
                        <span className="block text-sm text-muted-foreground">{current.role}</span>
                      </span>
                    </figcaption>
                  </motion.figure>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show testimonial ${i + 1} of ${count}`}
                    aria-current={i === index ? "true" : undefined}
                    className="grid size-6 place-items-center"
                  >
                    <span
                      className={
                        i === index
                          ? "h-2 w-6 rounded-full bg-gradient-brand transition-all"
                          : "size-2 rounded-full bg-foreground/25 transition-all"
                      }
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-glass-border px-4 text-sm font-medium transition-colors hover:bg-foreground/10"
                >
                  {playing ? (
                    <Pause className="size-4" aria-hidden="true" />
                  ) : (
                    <Play className="size-4" aria-hidden="true" />
                  )}
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous testimonial"
                  className="grid size-11 place-items-center rounded-full border border-glass-border transition-colors hover:bg-foreground/10"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next testimonial"
                  className="grid size-11 place-items-center rounded-full border border-glass-border transition-colors hover:bg-foreground/10"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
