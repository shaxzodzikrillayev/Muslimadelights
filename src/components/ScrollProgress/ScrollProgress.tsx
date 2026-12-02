import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import './ScrollProgress.scss';

/** A slim gold reading-progress line that follows the page scroll smoothly. */
export function ScrollProgress() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
    />
  );
}
