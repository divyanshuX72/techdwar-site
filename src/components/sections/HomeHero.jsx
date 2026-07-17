import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Subheading from '@/components/ui/Subheading'
import Button from '@/components/ui/Button'
import ScrollIndicator from '@/components/ui/ScrollIndicator'
import ProductEcosystem from '@/components/sections/ProductEcosystem'
import { staggerContainer, fadeUp, fadeIn } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useMouseParallax } from '@/hooks/useMouseParallax'
import { useIsMobile } from '@/hooks/useMediaQuery'

/**
 * HomeHero — Bespoke homepage hero section.
 *
 * Left: headline hierarchy, supporting paragraph, CTA pair, micro-trust stats.
 * Right: ProductEcosystem layered dashboard preview.
 * Background: engineering grid + radial light + noise texture.
 * Motion: stagger entrance, mouse parallax, scroll indicator.
 */

const MICRO_TRUST = [
  { value: '120+', label: 'Projects Delivered' },
  { value: '6', label: 'Products Built' },
  { value: '15+', label: 'Industries' },
  { value: '24hr', label: 'Support SLA' },
]

export default function HomeHero() {
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const { containerProps, style: parallaxStyle } = useMouseParallax({
    strength: isMobile ? 0 : 12,
  })

  const motionWrapper = prefersReducedMotion
    ? {}
    : {
        variants: staggerContainer(0.12),
        initial: 'hidden',
        animate: 'visible',
      }

  const item = prefersReducedMotion ? {} : { variants: fadeUp }

  return (
    <section
      className="relative w-full overflow-hidden"
      aria-labelledby="hero-heading"
      {...containerProps}
    >
      {/* ─── Background Layers ─────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 hero-noise" />
      </div>

      {/* ─── Content ───────────────────────────────────────── */}
      <div className="relative z-10 container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center min-h-[90vh] py-28 lg:py-0">

          {/* ── Left: Text Content ──────────────────────────── */}
          <motion.div
            className="flex flex-col max-w-xl lg:max-w-none"
            {...motionWrapper}
          >
            {/* Eyebrow */}
            <motion.div {...item} className="mb-5">
              <Subheading>Engineering Digital Excellence</Subheading>
            </motion.div>

            {/* Headline */}
            <motion.div {...item}>
              <Heading
                level={1}
                size="display"
                id="hero-heading"
                className="mb-6"
              >
                We Build Software{' '}
                <span className="text-[var(--accent)]">That Runs</span>{' '}
                Your Business
              </Heading>
            </motion.div>

            {/* Supporting paragraph */}
            <motion.div {...item}>
              <Paragraph
                size="lg"
                className="text-[var(--muted)] mb-10 max-w-lg"
              >
                Enterprise applications, cloud platforms, and healthcare systems —
                engineered for performance, security, and long-term reliability.
              </Paragraph>
            </motion.div>

            {/* CTAs */}
            <motion.div {...item} className="flex flex-wrap items-center gap-4 mb-12">
              <Button
                variant="primary"
                size="lg"
                as="a"
                href="/contact"
                arrow
                magnetic={!prefersReducedMotion}
              >
                Start a Conversation
              </Button>
              <Button
                variant="outline"
                size="lg"
                as="a"
                href="/services"
                magnetic={!prefersReducedMotion}
              >
                Our Services
              </Button>
            </motion.div>

            {/* Micro-trust row */}
            <motion.div
              {...item}
              className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 pt-8 border-t border-border"
            >
              {MICRO_TRUST.map((stat) => (
                <div key={stat.label}>
                  <div className="text-h5 font-heading font-semibold text-heading leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-caption text-[var(--muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Product Ecosystem ─────────────────────── */}
          <motion.div
            className="relative hidden lg:block"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <ProductEcosystem parallaxStyle={parallaxStyle} />
          </motion.div>

          {/* ── Mobile: Simplified Ecosystem ─────────────────── */}
          <motion.div
            className="relative block lg:hidden"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ProductEcosystem className="!min-h-[340px]" />
          </motion.div>
        </div>

        {/* ─── Scroll Indicator ──────────────────────────────── */}
        <div className="hidden lg:flex justify-center pb-8 -mt-8">
          <ScrollIndicator />
        </div>
      </div>
    </section>
  )
}
