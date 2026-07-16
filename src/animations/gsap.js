/**
 * TechDwar Technologies — GSAP Animation Utilities
 *
 * Premium motion effects that require GSAP's power:
 * - Mask reveal (text blocks)
 * - Image reveal (clip-path wipe + scale)
 * - Text reveal (split-text character animation)
 * - Sticky reveal (ScrollTrigger pin + reveal)
 *
 * Import GSAP and ScrollTrigger lazily to avoid SSR issues.
 */

let gsapModule = null
let ScrollTriggerModule = null

/**
 * Lazily initialize GSAP + ScrollTrigger.
 */
async function ensureGSAP() {
  if (!gsapModule) {
    const gsapImport = await import('gsap')
    const stImport = await import('gsap/ScrollTrigger')

    gsapModule = gsapImport.gsap || gsapImport.default
    ScrollTriggerModule = stImport.ScrollTrigger || stImport.default

    gsapModule.registerPlugin(ScrollTriggerModule)
  }

  return { gsap: gsapModule, ScrollTrigger: ScrollTriggerModule }
}

/**
 * Image reveal — clip-path wipe with subtle scale.
 *
 * @param {HTMLElement} element - The image wrapper element
 * @param {Object} options
 * @param {string} options.direction - 'up' | 'down' | 'left' | 'right' (default: 'up')
 * @param {number} options.duration - Animation duration (default: 1.4)
 * @param {string} options.trigger - ScrollTrigger start (default: 'top 85%')
 */
export async function imageReveal(element, options = {}) {
  const { gsap } = await ensureGSAP()

  const {
    direction = 'up',
    duration = 1.4,
    trigger = 'top 85%',
  } = options

  const clipPaths = {
    up: { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' },
    down: { from: 'inset(0 0 100% 0)', to: 'inset(0 0 0% 0)' },
    left: { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' },
    right: { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' },
  }

  const clip = clipPaths[direction]

  gsap.fromTo(
    element,
    {
      clipPath: clip.from,
      scale: 1.15,
    },
    {
      clipPath: clip.to,
      scale: 1,
      duration,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: element,
        start: trigger,
        once: true,
      },
    }
  )
}

/**
 * Mask reveal — reveal a text block with a sliding mask.
 *
 * @param {HTMLElement} element - The element to reveal
 * @param {Object} options
 */
export async function maskReveal(element, options = {}) {
  const { gsap } = await ensureGSAP()

  const {
    duration = 1,
    delay = 0,
    trigger = 'top 85%',
  } = options

  gsap.fromTo(
    element,
    {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0,
    },
    {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      duration,
      delay,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: element,
        start: trigger,
        once: true,
      },
    }
  )
}

/**
 * Text reveal — character-by-character animation.
 * Wraps each character in a span for individual animation.
 *
 * @param {HTMLElement} element - The text container element
 * @param {Object} options
 */
export async function textReveal(element, options = {}) {
  const { gsap } = await ensureGSAP()

  const {
    duration = 0.6,
    stagger = 0.02,
    trigger = 'top 85%',
  } = options

  const text = element.textContent
  element.textContent = ''
  element.style.overflow = 'hidden'

  const chars = text.split('').map((char) => {
    const span = document.createElement('span')
    span.style.display = 'inline-block'
    span.style.willChange = 'transform, opacity'
    span.textContent = char === ' ' ? '\u00A0' : char
    element.appendChild(span)
    return span
  })

  gsap.fromTo(
    chars,
    {
      y: '110%',
      opacity: 0,
    },
    {
      y: '0%',
      opacity: 1,
      duration,
      stagger,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: element,
        start: trigger,
        once: true,
      },
    }
  )
}

/**
 * Sticky reveal — pin element and reveal content on scroll.
 *
 * @param {HTMLElement} element - The element to pin
 * @param {HTMLElement|string} triggerElement - ScrollTrigger trigger
 * @param {Object} options
 */
export async function stickyReveal(element, triggerElement, options = {}) {
  const { gsap, ScrollTrigger } = await ensureGSAP()

  const {
    start = 'top top',
    end = 'bottom bottom',
    scrub = 1,
  } = options

  gsap.fromTo(
    element,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerElement || element,
        start,
        end,
        scrub,
        pin: true,
      },
    }
  )
}

/**
 * Kill all GSAP ScrollTriggers — useful for cleanup on route change.
 */
export async function killAllScrollTriggers() {
  const { ScrollTrigger } = await ensureGSAP()
  ScrollTrigger.getAll().forEach((st) => st.kill())
}
