import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import TimelineCard from '@/components/cards/TimelineCard'
import SectionState from './SectionState'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Timeline — Vertical chronological timeline.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{date: string, title: string, description: string}>} items
 */
export default function Timeline({
  eyebrow,
  title,
  description,
  items = [],
  loading = false,
  error = null,
  onRetry,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  const motionWrapperProps = prefersReducedMotion ? {} : {
    variants: staggerContainer(0.15),
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, margin: '-80px' }
  }

  return (
    <SectionContainer narrow className={className} {...props}>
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
        isEmpty={items.length === 0}
        onRetry={onRetry}
        emptyTitle="No Timeline Available"
        emptyDescription="We are currently updating our history."
      >
        <motion.div
          className="relative max-w-2xl mx-auto"
          {...motionWrapperProps}
        >
          {items.map((item, i) => {
            const isLast = i === items.length - 1
            const card = (
              <TimelineCard
                date={item.date}
                title={item.title}
                description={item.description}
                isLast={isLast}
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
