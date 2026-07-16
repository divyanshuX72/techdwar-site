import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import SectionState from './SectionState'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ProcessTimeline — Procedural step-by-step timeline (horizontal on desktop).
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{title: string, description: string, icon?: ReactNode}>} steps
 */
export default function ProcessTimeline({
  eyebrow,
  title,
  description,
  steps = [],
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
    <SectionContainer className={className} {...props}>
      {(title || eyebrow || description) && (
        <SectionHeader
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      )}

      <SectionState
        loading={loading}
        error={error}
        isEmpty={steps.length === 0}
        onRetry={onRetry}
        emptyTitle="No Process Steps Available"
        emptyDescription="Process details are currently being updated."
      >
        <motion.div
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
          {...motionWrapperProps}
        >
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[4.5rem] left-[10%] right-[10%] h-[1px] bg-border z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={prefersReducedMotion ? {} : fadeUp}
              className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--surface)] border border-border text-heading mb-6 shadow-sm">
                {step.icon ? step.icon : (
                  <span className="font-heading font-bold text-lg">{i + 1}</span>
                )}
              </div>
              <h3 className="text-h6 font-heading font-semibold text-heading mb-3">
                {step.title}
              </h3>
              <p className="text-body text-[var(--muted)]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </SectionState>
    </SectionContainer>
  )
}
