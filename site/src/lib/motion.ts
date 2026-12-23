import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();

function isPausedNow(): boolean {
  return document.documentElement.dataset.motion === 'paused';
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// one switch for every loop on the page (WCAG 2.2.2): it sets data-motion on <html>, and CSS pauses each .loop
export function useMotionPaused(): [boolean, () => void] {
  const isPaused = useSyncExternalStore(subscribe, isPausedNow, () => false);
  const toggle = useCallback(() => {
    if (isPausedNow()) delete document.documentElement.dataset.motion;
    else document.documentElement.dataset.motion = 'paused';
    listeners.forEach((listener) => listener());
  }, []);
  return [isPaused, toggle];
}
