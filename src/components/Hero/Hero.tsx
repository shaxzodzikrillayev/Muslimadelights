import type { MouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { DESSERT_IMAGES } from '../../data/brand';
import type { UIStrings } from '../../data/i18n';
import './Hero.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroProps {
  copy: UIStrings;
  active: boolean;
}

export function Hero({ copy, active }: HeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { scrollY } = useScroll();

  const mainY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 78]);
  const floatTopY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : -58]);
  const floatBottomY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 44]);

  const pointerX = useSpring(0, { stiffness: 130, damping: 20, mass: 0.55 });
  const pointerY = useSpring(0, { stiffness: 130, damping: 20, mass: 0.55 });

  const handleGalleryPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    pointerX.set(x * 14);
    pointerY.set(y * 10);
  };

  const resetGalleryPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 26 },
    animate: active
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: prefersReducedMotion ? 0 : 26 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.85,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_LUX,
    },
  });

  const galleryReveal = {
    initial: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 },
    animate: active
      ? { opacity: 1, scale: 1 }
      : { opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.95,
      delay: prefersReducedMotion ? 0 : 0.16,
      ease: EASE_LUX,
    },
  };

  const handleExplore = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('menu');
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />

      {!prefersReducedMotion && (
        <div className="hero__sparks" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.span
              key={index}
              className={`hero__spark hero__spark--${index + 1}`}
              animate={{ y: [0, -18, 0], opacity: [0.25, 0.8, 0.25] }}
              transition={{ duration: 5 + index * 0.7, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 }}
            />
          ))}
        </div>
      )}

      <div className="hero__inner container">
        <div className="hero__content">
          <motion.p className="eyebrow hero__eyebrow" {...reveal(0)}>
            <Sparkles size={13} strokeWidth={1.5} aria-hidden="true" />
            {copy.heroEyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            className="display-title hero__title"
            aria-label={copy.heroTitle}
            {...reveal(0.08)}
          >
            {copy.heroTitleLead}
            <br />
            <em>{copy.heroTitleAccent}</em>
          </motion.h1>

          <motion.p className="hero__subtitle" {...reveal(0.16)}>
            {copy.heroSubtitle}
          </motion.p>

          <motion.div className="hero__ornament" aria-hidden="true" {...reveal(0.22)}>
            <span />
            <i />
            <span />
          </motion.div>

          <motion.div {...reveal(0.28)}>
            <motion.a
              className="hero__button"
              href="#menu"
              onClick={handleExplore}
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            >
              <span>{copy.heroButton}</span>
              <ArrowDown size={16} strokeWidth={1.6} aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.p className="hero__note" {...reveal(0.34)}>
            {copy.heroNote}
          </motion.p>
        </div>

        <motion.div
          className="hero__gallery"
          aria-label="Dessert imagery"
          style={{ x: pointerX, y: pointerY }}
          onPointerMove={handleGalleryPointer}
          onPointerLeave={resetGalleryPointer}
          onPointerCancel={resetGalleryPointer}
          {...galleryReveal}
        >
          <motion.figure className="hero__frame hero__frame--main" style={{ y: mainY }}>
            <div className="hero__float hero__float--main">
              <img src={DESSERT_IMAGES[1].src} alt={DESSERT_IMAGES[1].alt} />
            </div>
            <figcaption>
              <span aria-hidden="true">✦</span>
              {copy.heroNote}
            </figcaption>
          </motion.figure>

          <motion.figure className="hero__frame hero__frame--top" style={{ y: floatTopY }}>
            <div className="hero__float hero__float--top">
              <img src={DESSERT_IMAGES[0].src} alt={DESSERT_IMAGES[0].alt} />
            </div>
          </motion.figure>

          <motion.figure className="hero__frame hero__frame--bottom" style={{ y: floatBottomY }}>
            <div className="hero__float hero__float--bottom">
              <img src={DESSERT_IMAGES[2].src} alt={DESSERT_IMAGES[2].alt} />
            </div>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
}
