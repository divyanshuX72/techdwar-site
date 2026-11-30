/**
 * TechDwar Technologies — Framer Motion Animation Presets
 *
 * Premium, refined motion design.
 * Every preset is tuned to feel intentional — not bouncy, not stiff.
 */

/* ─── Easing ───────────────────────────────────────────────── */
export const easing = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
  inOutCubic: [0.65, 0, 0.35, 1],
  outCubic: [0.33, 1, 0.68, 1],
}

/* ─── Default transition ───────────────────────────────────── */
export const defaultTransition = {
  duration: 0.7,
  ease: easing.outExpo,
}

export const fastTransition = {
  duration: 0.4,
  ease: easing.outQuart,
}

export const slowTransition = {
  duration: 1,
  ease: easing.outExpo,
}

/* ─── Fade variants ────────────────────────────────────────── */
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
}

export const fadeDown = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
}

export const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: easing.outQuart },
  },
}

/* ─── Scale variants ───────────────────────────────────────── */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
}

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: easing.outExpo },
  },
}

/* ─── Stagger container ────────────────────────────────────── */
export const staggerContainer = (staggerDelay = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
})

/* ─── Stagger child ────────────────────────────────────────── */
export const staggerChild = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing.outQuart },
  },
}

/* ─── Hover lift ───────────────────────────────────────────── */
export const hoverLift = {
  rest: { y: 0, transition: fastTransition },
  hover: { y: -4, transition: fastTransition },
}

/* ─── Page transitions ─────────────────────────────────────── */
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing.outQuart },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.3, ease: easing.inOutCubic },
  },
}

/* ─── Accordion / collapse ─────────────────────────────────── */
export const collapseVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.3, ease: easing.inOutCubic },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.4, ease: easing.outQuart },
  },
}

/* ─── Navbar ───────────────────────────────────────────────── */
export const navbarVariants = {
  visible: {
    y: 0,
    transition: { duration: 0.3, ease: easing.outQuart },
  },
  hidden: {
    y: '-100%',
    transition: { duration: 0.3, ease: easing.inOutCubic },
  },
}

/* ─── Mobile menu ──────────────────────────────────────────── */
export const mobileMenuVariants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.3, ease: easing.inOutCubic },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: easing.outExpo,
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
}

export const mobileMenuItemVariants = {
  closed: { opacity: 0, x: -20 },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: easing.outExpo },
  },
}

/* ─── Image reveal ─────────────────────────────────────────── */
export const imageRevealVariants = {
  hidden: {
    clipPath: 'inset(9% 0 3% 0)',
    opacity: 0.65,
  },
  visible: {
    clipPath: 'inset(0)',
    opacity: 1,
    transition: { duration: 0.48, ease: easing.outExpo },
  },
}

/* ─── Mosaic image reveal (6 architectural tiles + subtle settle) ── */
export const MOSAIC_DELAYS = {
  diagonal: [0, 0.055, 0.11, 0.075, 0.13, 0.185],
  reverse: [0.11, 0.055, 0, 0.185, 0.13, 0.075],
  up: [0.12, 0.15, 0.12, 0, 0.04, 0],
}

export const mosaicScaleVariants = {
  hidden: { scale: 1.045 },
  visible: {
    scale: 1,
    transition: { duration: 0.68, ease: easing.outExpo },
  },
}

export const mosaicTileVariants = {
  hidden: { scaleY: 1, opacity: 1 },
  visible: ({ delay }) => ({
    scaleY: 0,
    opacity: 0,
    transition: {
      scaleY: { duration: 0.46, delay, ease: easing.outExpo },
      opacity: { duration: 0.28, delay: delay + 0.16, ease: easing.outCubic },
    },
  }),
}

/* ─── Scroll-story section primitives ──────────────────────── */
export const storyFadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.46, delay, ease: easing.outQuart },
  },
})

export const storyListVariants = (delayChildren = 0.2) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren,
    },
  },
})

export const storyListItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easing.outQuart },
  },
}

/* ─── Counter ──────────────────────────────────────────────── */
export const counterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing.outQuart },
  },
}

/* ─── Wave Heading Reveal ──────────────────────────────────── */
export const WAVE_SETTLE_DELAY_MS = 120
export const WAVE_CHAR_GLOW_DURATION_MS = 420

export const waveCharVariants = {
  hidden: {
    opacity: 0,
    y: '0.44em',
    rotate: 1.4,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      y: { duration: 0.4, delay, ease: easing.outExpo },
      rotate: { duration: 0.4, delay, ease: easing.outExpo },
      opacity: { duration: 0.275, delay, ease: easing.outQuart },
    },
  }),
}

export function getWaveCharDelay({
  charIndex,
  wordIndex,
  totalChars,
  baseDelay = 0.025,
}) {
  const charStep = Math.min(0.01375, 0.325 / Math.max(totalChars - 1, 1))
  const wordLead = 0.01125
  return baseDelay + charIndex * charStep + wordIndex * wordLead
}

export function getWaveGlowDelayMs({ charIndex, totalChars }) {
  const spreadMs = Math.min(810, Math.max(totalChars - 1, 0) * 51)
  const stepMs = totalChars > 1 ? spreadMs / (totalChars - 1) : 0
  return Math.round(charIndex * stepMs)
}
