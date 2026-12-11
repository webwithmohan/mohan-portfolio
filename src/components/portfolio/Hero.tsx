import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { Magnetic } from "./motion-primitives";
import { SocialLinks } from "./SocialLinks";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Types and deletes each role in turn. Shows the first role when motion is reduced. */
function TypedRoles({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0] ?? "");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let role = 0;
    let chars = (roles[0] ?? "").length;
    let deleting = true;
    let id: number;
    const tick = () => {
      const current = roles[role] ?? "";
      let delay = deleting ? 38 : 80;
      if (deleting) {
        chars -= 1;
        if (chars <= 0) {
          deleting = false;
          role = (role + 1) % roles.length;
          delay = 350;
        }
      } else {
        chars += 1;
        if (chars >= (roles[role] ?? "").length) {
          deleting = true;
          delay = 1800;
        }
      }
      setText((deleting && chars > 0 ? current : (roles[role] ?? "")).slice(0, Math.max(chars, 0)));
      id = window.setTimeout(tick, delay);
    };
    id = window.setTimeout(tick, 2600);
    return () => window.clearTimeout(id);
  }, [reduce, roles]);

  return (
    <p className="font-display text-xl font-medium sm:text-2xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">
        <span className="text-gradient">{text}</span>
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-pulse bg-brand-cyan" />
      </span>
    </p>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const words = profile.headline.split(" ");

  // Pointer position, from -0.5 to 0.5, eased with springs.
  const px = useSpring(useMotionValue(0), { stiffness: 40, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 40, damping: 18 });
  const blobAX = useTransform(px, (v) => v * 120);
  const blobAY = useTransform(py, (v) => v * 120);
  const blobBX = useTransform(px, (v) => v * -90);
  const blobBY = useTransform(py, (v) => v * -90);
  const blobCX = useTransform(px, (v) => v * 60);
  const blobCY = useTransform(py, (v) => v * -70);

  // Parallax for the glass shapes while scrolling past the hero.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [px, py, reduce]);

  const float = (duration: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -18, 0], rotate: [0, 4, 0] },
          transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pt-32 pb-20"
    >
      {/* Gradient mesh that drifts with the pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{ opacity: "var(--mesh-opacity)" }}
      >
        <motion.div
          style={{ x: blobAX, y: blobAY }}
          className="absolute -top-32 -left-24 size-[34rem] rounded-full bg-brand-indigo blur-[130px]"
        />
        <motion.div
          style={{ x: blobBX, y: blobBY }}
          className="absolute top-1/4 -right-32 size-[30rem] rounded-full bg-brand-cyan/70 blur-[140px]"
        />
        <motion.div
          style={{ x: blobCX, y: blobCY }}
          className="absolute -bottom-40 left-1/3 size-[32rem] rounded-full bg-brand-pink/70 blur-[150px]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--glass-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--glass-border)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
      />

      {/* Floating glass shapes */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div style={{ y: slow }} className="absolute top-[18%] right-[8%] hidden sm:block">
          <motion.div
            {...float(7)}
            className="size-28 rotate-12 rounded-[2rem] glass bg-linear-to-br from-brand-indigo/40 to-transparent lg:size-40"
          />
        </motion.div>
        <motion.div style={{ y: fast }} className="absolute bottom-[16%] left-[6%]">
          <motion.div
            {...float(9)}
            className="size-20 rounded-full glass bg-linear-to-tr from-brand-pink/40 to-transparent lg:size-32"
          />
        </motion.div>
        <motion.div style={{ y: fast }} className="absolute right-[18%] bottom-[12%] hidden md:block">
          <motion.div
            {...float(6)}
            className="h-16 w-36 -rotate-12 rounded-full glass bg-linear-to-r from-brand-cyan/40 to-transparent"
          />
        </motion.div>
        <motion.div style={{ y: slow }} className="absolute top-[26%] left-[12%] hidden lg:block">
          <motion.div
            {...float(8)}
            className="size-14 rotate-45 rounded-2xl glass bg-linear-to-br from-brand-cyan/30 to-transparent"
          />
        </motion.div>
      </motion.div>

      <div className="mx-auto w-full max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-sm text-muted-foreground"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-cyan opacity-70 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-cyan" />
          </span>
          {profile.greeting}
        </motion.p>

        <h1
          aria-label={profile.headline}
          className="text-[clamp(2.75rem,9vw,6.75rem)] leading-[0.98] font-bold text-balance"
        >
          {words.map((word, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
            >
              <motion.span
                className={
                  profile.headlineAccents.includes(word)
                    ? "inline-block text-gradient"
                    : "inline-block"
                }
                initial={{ y: "110%", opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
        >
          <div className="mt-8">
            <TypedRoles roles={profile.roles} />
          </div>
          <p className="mx-auto mt-5 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-4 font-semibold text-primary-foreground shadow-glow"
              >
                View projects
                <ArrowUpRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold transition-colors hover:border-brand-cyan/50"
              >
                <Download className="size-4.5" />
                Download CV
              </a>
            </Magnetic>
          </div>

          <SocialLinks className="mt-10 justify-center" />
        </motion.div>
      </div>
    </section>
  );
}
