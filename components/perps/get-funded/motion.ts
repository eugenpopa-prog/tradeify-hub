import type { Transition } from "motion/react";

// The motion tokens the glow button needs, from tradeify-astro-website
// (lib/motion.ts). Seconds, as Motion expects.
export const duration = {
  feedback: 0.15,
} as const;

export const spring = {
  // Something gliding back to rest on its own.
  settle: { type: "spring", duration: 0.5, bounce: 0 },
  // Decoration that follows the cursor: critically damped, about 20ms behind.
  follow: { type: "spring", stiffness: 10000, damping: 200 },
} as const satisfies Record<string, Transition>;
