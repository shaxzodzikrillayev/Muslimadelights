import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { DESSERT_IMAGES } from '../../data/brand';
import { createOrbitParticles } from '../../data/intro';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './FoodShowcase.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STEP = 620;
const FINAL_AT = STEP * 3;
const END_AT = FINAL_AT + 220;

interface FoodShowcaseProps {
  active: boolean;
  reducedMotion: boolean;
  onComplete: () => void;
}

const orbitPoint = (angle: number, radius: number) => ({
  x: Math.cos(angle) * radius,
  y: Math.sin(angle) * radius,
});

export function FoodShowcase({ active, reducedMotion, onComplete }: FoodShowcaseProps) {
  const [current, setCurrent] = useState(-1);
  const isMobile = useMediaQuery('(max-width: 640px)');
  const completed = useRef(false);
  const particles = useMemo(
    () => createOrbitParticles(isMobile ? 9 : 18),
    [isMobile],
  );

  const signalComplete = useCallback(() => {
    if (completed.current) return;
    completed.current = true;
    onComplete();
  }, [onComplete]);

  // Three dishes, each held just long enough to read as a deliberate reveal.
  useEffect(() => {
    if (!active) return;

    if (reducedMotion) {
      setCurrent(0);
      const timer = window.setTimeout(signalComplete, 520);
      return () => window.clearTimeout(timer);
    }

    // Show the first dish immediately so the showcase never opens on an empty stage.
    setCurrent(0);

    const timers: number[] = [];
    const at = (callback: () => void, delay: number) => {
      timers.push(window.setTimeout(callback, delay));
    };

    at(() => setCurrent(1), STEP);
    at(() => setCurrent(2), STEP * 2);
    at(() => setCurrent(-1), FINAL_AT);
    at(signalComplete, END_AT);

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [active, reducedMotion, signalComplete]);

  return (
    <div
      className={`showcase${active ? ' showcase--active' : ''}${
        reducedMotion ? ' showcase--reduced' : ''
      }`}
      aria-hidden="true"
    >
      <motion.div
        className="showcase__camera"
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={
          active && !reducedMotion
            ? {
                x: [0, -11, 8, 0],
                y: [0, 6, -8, 0],
                scale: [1, 1.028, 1.014, 1],
              }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 2, ease: 'easeInOut', times: [0, 0.42, 0.78, 1] }}
      >
        <motion.div
          className="showcase__light"
          initial={{ opacity: 0, scale: 1 }}
          animate={
            active && !reducedMotion
              ? { opacity: [0.4, 0.88, 0.62], scale: [1, 1.08, 1.02] }
              : { opacity: reducedMotion && active ? 0.6 : 0, scale: 1 }
          }
          transition={{ duration: reducedMotion ? 0 : 2, ease: 'easeInOut' }}
        />

        <motion.div
          className="showcase__halo"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            active
              ? { opacity: reducedMotion ? 0.5 : [0, 0.9, 0.55], scale: reducedMotion ? 1 : [0.94, 1.04, 1] }
              : { opacity: 0, scale: 0.94 }
          }
          transition={{ duration: reducedMotion ? 0 : 1.4, ease: EASE_LUX }}
        />

        {active && !reducedMotion && (
          <div className="showcase__particles">
            {particles.map((particle, index) => {
              const start = orbitPoint(particle.angle, particle.radius);
              const middle = orbitPoint(particle.angle + 1.25, particle.radius * 1.06);
              const end = orbitPoint(particle.angle + 2.5, particle.radius * 0.92);
              const close = orbitPoint(particle.angle + Math.PI * 2, particle.radius);

              return (
                <motion.span
                  key={index}
                  className="showcase__particle"
                  style={{
                    width: particle.size,
                    height: particle.size,
                    marginLeft: -particle.size / 2,
                    marginTop: -particle.size / 2,
                  }}
                  initial={{ opacity: 0, x: start.x, y: start.y }}
                  animate={{
                    opacity: [0, particle.opacity, particle.opacity * 0.7, 0],
                    x: [start.x, middle.x, end.x, close.x],
                    y: [start.y, middle.y, end.y, close.y],
                    scale: [0.5, 1, 1, 0.5],
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    ease: 'easeInOut',
                  }}
                />
              );
            })}
          </div>
        )}

        {DESSERT_IMAGES.map((dish, index) => {
          const shown = current === index;

          return (
            <motion.figure
              key={dish.src}
              className={`showcase__dish showcase__dish--${index + 1}`}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={
                shown
                  ? reducedMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 1, scale: 1.035, y: [10, -8, 2] }
                  : { opacity: 0, scale: 0.94, y: -10 }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: shown ? 0.34 : 0.28 },
                      scale: { duration: shown ? 0.9 : 0.28, ease: EASE_LUX },
                      y: shown
                        ? { duration: 0.95, times: [0, 0.5, 1], ease: 'easeInOut' }
                        : { duration: 0.28 },
                    }
              }
              style={{ zIndex: shown ? 2 : 1 }}
            >
              <div className="showcase__dish-media">
                <img src={dish.src} alt="" decoding="async" />
              </div>
              <figcaption className="showcase__caption">
                <span aria-hidden="true">✦</span>
                {dish.label}
              </figcaption>
            </motion.figure>
          );
        })}
      </motion.div>
    </div>
  );
}
