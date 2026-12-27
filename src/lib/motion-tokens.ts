/** Shared motion timings and easing for a consistent, accessible interface. */
export const motionTokens = {
  duration: {
    micro: 0.16,
    standard: 0.24,
    emphasis: 0.42,
    reveal: 0.82,
    hero: 1.18,
  },
  ease: {
    standard: "easeOut" as const,
    entrance: "easeOut" as const,
    editorial: [0.22, 1, 0.36, 1] as [number, number, number, number],
    cinematic: [0.76, 0, 0.24, 1] as [number, number, number, number],
  },
  spring: {
    drawer: { type: "spring" as const, damping: 30, stiffness: 260 },
    interaction: { type: "spring" as const, damping: 22, stiffness: 280 },
  },
  viewport: {
    section: { once: true, amount: 0.12 },
    card: { once: true, amount: 0.18 },
  },
  stagger: {
    cards: 0.1,
    maximum: 0.6,
  },
} as const;
