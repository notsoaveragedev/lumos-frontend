/**
 * Shared motion curves (framer-motion needs tuples, so they live in JS).
 * out:    reveals and entrances, fast start, long settle
 * inOut:  big sweeps such as the hero light reveal
 * quad:   hovers and small UI feedback
 */
export const ease = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
  quad: [0.25, 0.46, 0.45, 0.94],
} as const;
