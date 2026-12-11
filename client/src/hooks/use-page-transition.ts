import { useSyncExternalStore } from 'react';

function subscribe(listener: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

export function usePageTransition() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => true
  );
  return !reduced && typeof document !== 'undefined' && 'startViewTransition' in document;
}
