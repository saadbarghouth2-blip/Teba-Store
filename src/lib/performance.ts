type NavigatorConnectionLike = Navigator & {
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
  deviceMemory?: number;
};

export const isMobileViewport = () =>
  typeof window !== 'undefined' && window.innerWidth < 768;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isConstrainedDevice = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;

  const nav = navigator as NavigatorConnectionLike;
  const saveDataEnabled = nav.connection?.saveData === true;
  const slowConnection = ['slow-2g', '2g'].includes(nav.connection?.effectiveType ?? '');
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;

  return (
    isMobileViewport() ||
    prefersReducedMotion() ||
    saveDataEnabled ||
    slowConnection ||
    lowMemory ||
    lowCpu
  );
};

export const shouldDisableBackgroundVideoAutoplay = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;

  const nav = navigator as NavigatorConnectionLike;
  const saveDataEnabled = nav.connection?.saveData === true;
  const slowConnection = ['slow-2g', '2g'].includes(nav.connection?.effectiveType ?? '');

  return (
    prefersReducedMotion() ||
    saveDataEnabled ||
    slowConnection
  );
};
