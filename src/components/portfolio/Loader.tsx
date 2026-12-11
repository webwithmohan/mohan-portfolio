import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

const CURTAIN = [0.76, 0, 0.24, 1] as const;

/** Short name reveal, then a two-layer curtain wipes up to show the site. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(
      () => {
        setShow(false);
        done.current();
      },
      quick ? 250 : 1900,
    );
    return () => window.clearTimeout(id);
  }, []);

  const panelExit = reduce
    ? { opacity: 0, transition: { duration: 0.3 } }
    : { y: "-100%", transition: { duration: 0.9, ease: CURTAIN } };

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100]"
          role="status"
          aria-label="Loading portfolio"
          initial="initial"
          animate="show"
          exit="exit"
          variants={{ exit: { transition: { staggerChildren: 0.14, staggerDirection: -1 } } }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-brand"
            variants={{ exit: panelExit }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-background"
            variants={{ exit: panelExit }}
          >
            <div className="flex overflow-hidden font-display text-7xl font-bold tracking-tight sm:text-8xl">
              {profile.name.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block text-gradient"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              ))}
            </div>
            <motion.p
              className="mt-4 text-xs tracking-[0.35em] text-muted-foreground uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {profile.title}
            </motion.p>
            <div className="mt-8 h-px w-40 overflow-hidden bg-border">
              <motion.div
                className="h-full origin-left bg-gradient-brand"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
