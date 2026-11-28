/**
 * Geometry for the "assembling logo" moment.
 * The shards share edges so the emblem resolves without visible seams.
 */
export interface LogoShard {
  path: string;
  from: { x: number; y: number; rotate: number; scale: number };
  delay: number;
}

export const LOGO_SHARDS: readonly LogoShard[] = [
  { path: 'M0 0 L66 4 L64 60 L0 66 Z', from: { x: -58, y: -42, rotate: -16, scale: 0.8 }, delay: 0 },
  { path: 'M66 4 L134 0 L132 68 L64 60 Z', from: { x: 16, y: -72, rotate: 12, scale: 0.86 }, delay: 0.05 },
  { path: 'M134 0 L200 0 L200 62 L132 68 Z', from: { x: 66, y: -36, rotate: 19, scale: 0.78 }, delay: 0.1 },
  { path: 'M0 66 L64 60 L70 128 L0 134 Z', from: { x: -68, y: 10, rotate: -12, scale: 0.84 }, delay: 0.15 },
  { path: 'M64 60 L132 68 L136 136 L70 128 Z', from: { x: -8, y: 34, rotate: -8, scale: 0.9 }, delay: 0.2 },
  { path: 'M132 68 L200 62 L200 130 L136 136 Z', from: { x: 74, y: 18, rotate: 14, scale: 0.8 }, delay: 0.25 },
  { path: 'M0 134 L70 128 L68 200 L0 200 Z', from: { x: -52, y: 58, rotate: -18, scale: 0.82 }, delay: 0.3 },
  { path: 'M70 128 L136 136 L134 200 L68 200 Z', from: { x: 6, y: 74, rotate: 10, scale: 0.88 }, delay: 0.35 },
  { path: 'M136 136 L200 130 L200 200 L134 200 Z', from: { x: 64, y: 52, rotate: 17, scale: 0.8 }, delay: 0.4 },
];

export interface ParticleSeed {
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  opacity: number;
}

/** Deterministic particles: stable across renders, no layout reads, no Math.random in render. */
export function createParticleSeeds(count: number): ParticleSeed[] {
  let seed = 20261128;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, () => ({
    left: 4 + next() * 92,
    top: 6 + next() * 88,
    size: 1.5 + next() * 3.5,
    delay: next() * 0.85,
    duration: 1.6 + next() * 1.8,
    drift: 12 + next() * 38,
    opacity: 0.35 + next() * 0.5,
  }));
}

export interface OrbitParticle {
  angle: number;
  radius: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

/** Gold motes that drift around the showcased dish rather than the whole screen. */
export function createOrbitParticles(count: number): OrbitParticle[] {
  let seed = 48271;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, () => ({
    angle: next() * Math.PI * 2,
    radius: 42 + next() * 88,
    size: 1.5 + next() * 3,
    delay: next() * 0.45,
    duration: 1.7 + next() * 1.2,
    opacity: 0.35 + next() * 0.45,
  }));
}
