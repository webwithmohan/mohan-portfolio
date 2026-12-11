import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Thin gradient bar at the very top showing how far the page is scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-brand"
      style={{ scaleX }}
    />
  );
}

/** Soft glow that trails the mouse. Desktop pointers only. */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 140, damping: 22, mass: 0.5 });
  const y = useSpring(my, { stiffness: 140, damping: 22, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      data-testid="cursor-glow"
      className="pointer-events-none fixed top-0 left-0 z-[55] size-[420px] rounded-full opacity-60 mix-blend-screen"
      style={{
        x,
        y,
        marginLeft: -210,
        marginTop: -210,
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--brand-indigo) 22%, transparent), transparent 62%)",
      }}
    />
  );
}
