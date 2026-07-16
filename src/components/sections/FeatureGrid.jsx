import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import FeatureCard from '@/components/cards/FeatureCard'
import SectionState from './SectionState'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * FeatureGrid — Responsive grid of features or services.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{icon: ReactNode, title: string, description: string}>} features
 * @prop {number} columns — 2, 3, or 4
 * @prop {boolean} loading
 * @prop {Error|null} error
 * @prop {Function} onRetry
 */
export default function FeatureGrid({
  eyebrow,
  title,
  description,
  features = [],
  columns = 3,
  loading = false,
  error = null,
  onRetry,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  const motionWrapperProps = prefersReducedMotion ? {} : {
    variants: staggerContainer(0.1),
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, margin: '-80px' }
  }

  return (
    <SectionContainer className={className} {...props}>
      {(title || eyebrow || description) && (
        <SectionHeader
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
          animate={!prefersReducedMotion}
        />
      )}

      <SectionState
        loading={loading}
        error={error}
        isEmpty={features.length === 0}
        onRetry={onRetry}
        emptyTitle="No Features Available"
        emptyDescription="We are currently updating our feature list. Please check back later."
      >
        <motion.div
          className={cn('grid gap-6 lg:gap-8', gridCols[columns])}
          {...motionWrapperProps}
        >
          {features.map((feature, i) => {
            const card = (
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                className="h-full"
              />
            )

            return prefersReducedMotion ? (
              <div key={i}>{card}</div>
            ) : (
              <motion.div key={i} variants={fadeUp}>
                {card}
              </motion.div>
            )
          })}
        </motion.div>
      </SectionState>
    </SectionContainer>
  )
}
