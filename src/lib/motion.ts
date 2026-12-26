export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const MOTION_TIMING = {
  preloaderMaxMs: 1100,
  heroRevealDelay: 0.1,
  cardStaggerMs: 45,
} as const;
