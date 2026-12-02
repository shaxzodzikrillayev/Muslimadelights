import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CRITICAL_ASSETS, DESSERT_IMAGES } from '../../data/brand';
import { createParticleSeeds, LOGO_SHARDS } from '../../data/intro';
import { useAssetPreloader } from '../../hooks/useAssetPreloader';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { MarkArtwork } from '../BrandLogo/BrandLogo';
import { FoodShowcase } from '../FoodShowcase/FoodShowcase';
import './IntroLoader.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MARK_ID = 'hb-intro-mark';
const GOLD_ID = 'hb-intro-gold';
const CRESCENT_ID = 'hb-intro-crescent';
const CLIP_PREFIX = 'hb-intro-shard';

interface IntroLoaderProps {
  onComplete: () => void;
}

interface IntroFlags {
  particles: boolean;
  assemble: boolean;
  settled: boolean;
  wordmark: boolean;
  tagline: boolean;
  rule: boolean;
  imagery: boolean;
  logoOut: boolean;
  leaving: boolean;
}

const HIDDEN_FLAGS: IntroFlags = {
  particles: false,
  assemble: false,
  settled: false,
  wordmark: false,
  tagline: false,
  rule: false,
  imagery: false,
  logoOut: false,
  leaving: false,
};

const VISIBLE_FLAGS: IntroFlags = {
  particles: false,
  assemble: true,
  settled: true,
  wordmark: true,
  tagline: true,
  rule: true,
  imagery: true,
  logoOut: false,
  leaving: false,
};

const schedule = (timers: number[], callback: () => void, delay: number) => {
  timers.push(window.setTimeout(callback, delay));
};

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isMobile = useMediaQuery('(max-width: 640px)');
  const startedAt = useRef(performance.now());
  const completed = useRef(false);

  const { progress, ready } = useAssetPreloader(CRITICAL_ASSETS, {
    minDuration: prefersReducedMotion ? 500 : 1500,
    maxWait: prefersReducedMotion ? 1400 : 1800,
  });

  const [flags, setFlags] = useState<IntroFlags>(
    prefersReducedMotion ? VISIBLE_FLAGS : HIDDEN_FLAGS,
  );
  const [showcaseActive, setShowcaseActive] = useState(false);

  const particles = useMemo(
    () => createParticleSeeds(isMobile ? 12 : 26),
    [isMobile],
  );

  const finish = useCallback(() => {
    if (completed.current) return;
    completed.current = true;
    onComplete();
  }, [onComplete]);

  const handleShowcaseComplete = useCallback(() => {
    setFlags((f) => ({ ...f, leaving: true }));
  }, []);

  // Brand moment: particles, assembly, glow, typography and the gold rule.
  useEffect(() => {
    if (prefersReducedMotion) {
      setFlags(VISIBLE_FLAGS);
      return;
    }

    const timers: number[] = [];
    schedule(timers, () => setFlags((f) => ({ ...f, particles: true })), 60);
    schedule(timers, () => setFlags((f) => ({ ...f, assemble: true })), 220);
    schedule(timers, () => setFlags((f) => ({ ...f, settled: true })), 940);
    schedule(timers, () => setFlags((f) => ({ ...f, wordmark: true })), 1120);
    schedule(timers, () => setFlags((f) => ({ ...f, tagline: true })), 1340);
    schedule(timers, () => setFlags((f) => ({ ...f, rule: true })), 1520);
    schedule(timers, () => setFlags((f) => ({ ...f, imagery: true })), 1650);

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [prefersReducedMotion]);

  // The stage changes hands only once the real imagery and fonts are settled.
  useEffect(() => {
    if (!ready) return;

    const elapsed = performance.now() - startedAt.current;
    const startAt = Math.max(120, (prefersReducedMotion ? 620 : 1860) - elapsed);
    const timer = window.setTimeout(() => {
      setFlags((f) => ({ ...f, logoOut: true }));
      setShowcaseActive(true);
    }, startAt);

    return () => window.clearTimeout(timer);
  }, [ready, prefersReducedMotion]);

  // Safety net: an interrupted showcase callback must never trap the visitor.
  useEffect(() => {
    if (!showcaseActive || flags.leaving) return;
    const timer = window.setTimeout(
      handleShowcaseComplete,
      prefersReducedMotion ? 900 : 2600,
    );
    return () => window.clearTimeout(timer);
  }, [showcaseActive, flags.leaving, prefersReducedMotion, handleShowcaseComplete]);

  // Guaranteed handoff even if an animation callback is interrupted.
  useEffect(() => {
    if (!flags.leaving) return;
    const timer = window.setTimeout(finish, prefersReducedMotion ? 420 : 950);
    return () => window.clearTimeout(timer);
  }, [flags.leaving, prefersReducedMotion, finish]);

  // Absolute ceiling: a background tab or a dropped callback must never lock the site.
  useEffect(() => {
    const timer = window.setTimeout(finish, prefersReducedMotion ? 2400 : 6000);
    return () => window.clearTimeout(timer);
  }, [finish, prefersReducedMotion]);

  const motionDuration = prefersReducedMotion ? 0 : undefined;

  return (
    <motion.div
      className={`intro${prefersReducedMotion ? ' intro--reduced' : ''}`}
      role="status"
      aria-label="Loading Home Bakery"
      initial={{ opacity: 1 }}
      animate={{
        opacity: flags.leaving ? 0 : 1,
        scale: flags.leaving ? 1.025 : 1,
      }}
      transition={{ duration: prefersReducedMotion ? 0.28 : 0.5, ease: EASE_SOFT }}
      onAnimationComplete={() => {
        if (flags.leaving) finish();
      }}
    >
      <div className="intro__texture" aria-hidden="true" />

      {!prefersReducedMotion && flags.particles && (
        <div className="intro__particles" aria-hidden="true">
          {particles.map((particle, index) => (
            <motion.span
              key={index}
              className="intro__particle"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: particle.size,
                height: particle.size,
              }}
              initial={{ opacity: 0, scale: 0.4, y: 0 }}
              animate={{
                opacity: [0, particle.opacity, particle.opacity * 0.55],
                scale: [0.4, 1, 0.85],
                y: -particle.drift,
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      <div className="intro__imagery" aria-hidden="true">
        {DESSERT_IMAGES.map((image, index) => (
          <motion.figure
            key={image.src}
            className={`intro__photo intro__photo--${index + 1}`}
            initial={{ opacity: 0, scale: 1.08, y: index === 0 ? 36 : -28 }}
            animate={
              flags.imagery
                ? {
                    opacity: flags.logoOut
                      ? index === 1
                        ? 0.38
                        : 0.28
                      : index === 1
                        ? 0.72
                        : 0.56,
                    scale: flags.logoOut ? 1.04 : 1,
                    y: 0,
                  }
                : { opacity: 0, scale: 1.08, y: index === 0 ? 36 : -28 }
            }
            transition={{
              duration: motionDuration ?? 1.15,
              delay: prefersReducedMotion ? 0 : index * 0.16,
              ease: EASE_SOFT,
            }}
          >
            <img src={image.src} alt="" decoding="async" />
          </motion.figure>
        ))}
      </div>

      <FoodShowcase
        active={showcaseActive}
        reducedMotion={prefersReducedMotion}
        onComplete={handleShowcaseComplete}
      />

      <motion.div
        className="intro__center"
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={
          flags.logoOut
            ? {
                opacity: 0,
                y: prefersReducedMotion ? 0 : -72,
                scale: prefersReducedMotion ? 1 : 0.96,
              }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: prefersReducedMotion ? 0.25 : 0.5, ease: EASE_LUX }}
      >
        <div className="intro__emblem-wrap">
          {!prefersReducedMotion && (
            <motion.span
              className="intro__orbit"
              aria-hidden="true"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: flags.settled ? 0.7 : 0, rotate: flags.settled ? 360 : 0 }}
              transition={{
                opacity: { duration: 0.8, ease: EASE_SOFT },
                rotate: { duration: 34, repeat: Infinity, ease: 'linear' },
              }}
            />
          )}

          <motion.span
            className="intro__glow"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              flags.settled
                ? prefersReducedMotion
                  ? { opacity: 0.28 }
                  : { opacity: [0, 0.85, 0.32] }
                : { opacity: 0 }
            }
            transition={
              !prefersReducedMotion && flags.settled
                ? { duration: 1.4, times: [0, 0.35, 1] }
                : { duration: motionDuration ?? 1.4 }
            }
          />

          <svg className="intro__emblem" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <linearGradient id={GOLD_ID} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7B5738" />
                <stop offset="46%" stopColor="#D9C3A6" />
                <stop offset="100%" stopColor="#A27C58" />
              </linearGradient>
              <mask id={CRESCENT_ID} maskUnits="userSpaceOnUse">
                <rect width="200" height="200" fill="#fbf3e8" />
                <circle cx="107" cy="33" r="14" fill="#000" />
              </mask>
              <g id={MARK_ID}>
                <MarkArtwork goldId={GOLD_ID} crescentMaskId={CRESCENT_ID} />
              </g>
              {LOGO_SHARDS.map((shard, index) => (
                <clipPath
                  key={shard.path}
                  id={`${CLIP_PREFIX}-${index}`}
                  clipPathUnits="userSpaceOnUse"
                >
                  <path d={shard.path} />
                </clipPath>
              ))}
            </defs>

            {prefersReducedMotion ? (
              <use href={`#${MARK_ID}`} />
            ) : (
              LOGO_SHARDS.map((shard, index) => (
                <motion.g
                  key={shard.path}
                  clipPath={`url(#${CLIP_PREFIX}-${index})`}
                  style={{ transformBox: 'view-box', transformOrigin: '100px 100px' }}
                  initial={{
                    x: shard.from.x,
                    y: shard.from.y,
                    rotate: shard.from.rotate,
                    scale: shard.from.scale,
                    opacity: 0,
                  }}
                  animate={
                    flags.assemble
                      ? { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                      : {
                          x: shard.from.x,
                          y: shard.from.y,
                          rotate: shard.from.rotate,
                          scale: shard.from.scale,
                          opacity: 0,
                        }
                  }
                  transition={{
                    duration: 0.88,
                    delay: shard.delay,
                    ease: EASE_LUX,
                  }}
                >
                  <use href={`#${MARK_ID}`} />
                </motion.g>
              ))
            )}
          </svg>
        </div>

        <motion.div
          className="intro__wordmark"
          initial={{ opacity: 0, y: 16 }}
          animate={flags.wordmark ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: motionDuration ?? 0.7, ease: EASE_LUX }}
        >
          <span className="intro__name">HOME</span>
          <span className="intro__divider" aria-hidden="true">
            <i />
          </span>
          <span className="intro__subname">BAKERY</span>
        </motion.div>

        <motion.p
          className="intro__tagline"
          initial={{ opacity: 0, y: 10 }}
          animate={flags.tagline ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: motionDuration ?? 0.5, ease: EASE_SOFT }}
        >
          A little taste of happiness
        </motion.p>

        <div className="intro__rule-wrap" aria-hidden="true">
          <motion.div
            className="intro__rule"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: flags.rule ? 1 : 0 }}
            transition={{ duration: motionDuration ?? 0.6, ease: EASE_SOFT }}
          />
        </div>
      </motion.div>

      <motion.div
        className="intro__progress"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: flags.rule ? 1 : 0 }}
        transition={{ duration: motionDuration ?? 0.4 }}
      >
        <motion.span
          className="intro__progress-fill"
          initial={{ scaleX: 0.04 }}
          animate={{ scaleX: Math.max(0.04, progress / 100) }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 110, damping: 24, mass: 0.45 }
          }
        />
      </motion.div>

      <span className="visually-hidden" aria-live="polite">
        {ready ? 'Ready' : 'Loading'}
      </span>
    </motion.div>
  );
}
