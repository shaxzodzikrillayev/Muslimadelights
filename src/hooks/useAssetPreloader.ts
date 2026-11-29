import { useEffect, useState } from 'react';

interface PreloadOptions {
  /** Minimum time the intro is allowed to play, so it never feels like a flash. */
  minDuration?: number;
  /** Hard ceiling: a slow image or font must never trap the visitor in the intro. */
  maxWait?: number;
}

interface PreloadState {
  progress: number;
  ready: boolean;
}

const now = () =>
  typeof performance !== 'undefined' ? performance.now() : Date.now();

/**
 * Waits for critical images and web fonts, reports progress, and always resolves.
 * Failures are treated as "settled" — the UI has graceful CSS fallbacks.
 */
export function useAssetPreloader(
  assets: readonly string[],
  { minDuration = 2100, maxWait = 3600 }: PreloadOptions = {},
): PreloadState {
  const [state, setState] = useState<PreloadState>({ progress: 0, ready: false });
  const key = assets.join('|');

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const resolvers: Array<() => void> = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const done = () => resolve();
        resolvers.push(done);
        timers.push(window.setTimeout(done, ms));
      });
    const startedAt = now();
    const sources = key ? key.split('|') : [];
    const total = sources.length + 1; // images + font set
    let settled = 0;

    const tick = () => {
      settled += 1;
      if (!cancelled) {
        setState({ progress: Math.round((settled / total) * 100), ready: false });
      }
    };

    const imageTasks = sources.map(
      (src) =>
        new Promise<void>((resolve) => {
          const image = new Image();
          let done = false;
          const finish = () => {
            if (done) return;
            done = true;
            tick();
            resolve();
          };
          image.onload = finish;
          image.onerror = finish;
          image.src = src;
          if (image.complete) finish();
        }),
    );

    const fontTask =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.then(tick).catch(tick)
        : Promise.resolve().then(tick);

    const timeout = wait(maxWait);

    void Promise.race([Promise.all([...imageTasks, fontTask]), timeout]).then(
      async () => {
        const remaining = Math.max(0, minDuration - (now() - startedAt));
        if (remaining > 0) await wait(remaining);
        if (!cancelled) setState({ progress: 100, ready: true });
      },
    );

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      resolvers.forEach((resolve) => resolve());
    };
  }, [key, minDuration, maxWait]);

  return state;
}
