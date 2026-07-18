import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * EnterpriseCTA — Final conversion section.
 *
 * One powerful headline. One supporting sentence.
 * One primary CTA. One secondary CTA.
 * Premium whitespace. Editorial typography.
 */
export default function EnterpriseCTA() {
  const prefersReducedMotion = useReducedMotion()

  const staggerProps = prefersReducedMotion
    ? {}
    : {
      variants: staggerContainer(0.1),
      initial: 'hidden',
      whileInView: 'visible',
      viewport: { once: true, margin: '-80px' },
    }

  const itemProps = prefersReducedMotion ? {} : { variants: fadeUp }

  return (
    <SectionContainer
      as="section"
      aria-labelledby="cta-heading"
      className="overflow-hidden"
    >
      {/* Subtle background treatment */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" aria-hidden="true" />

      <motion.div
        className="relative text-center max-w-2xl mx-auto py-8 lg:py-12"
        {...staggerProps}
      >
        <motion.div {...itemProps}>
          <Heading
            level={2}
            size="h2"
            id="cta-heading"
            className="mb-5"
          >
            Ready to Build Something{' '}
            <span className="text-[var(--accent)]">That Lasts?</span>
          </Heading>
        </motion.div>

        <motion.div {...itemProps}>
          <Paragraph size="lg" className="text-[var(--muted)] mb-10 max-w-lg mx-auto">
            Tell us about your project. We'll respond within 24 hours
            with an honest assessment of how we can help.
          </Paragraph>
        </motion.div>

        <motion.div {...itemProps} className="flex flex-wrap items-center justify-center gap-4">
          <Button
            as={Link}
            to="/contact"
            variant="primary"
            size="lg"
            arrow
            magnetic={!prefersReducedMotion}
          >
            Schedule Discovery Call
          </Button>
          <Button
            as={Link}
            to="/services"
            variant="outline"
            size="lg"
            magnetic={!prefersReducedMotion}
          >
            Explore Services
          </Button>
        </motion.div>
      </motion.div>
    </SectionContainer>
  )
}
