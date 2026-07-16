import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import SectionState from './SectionState'
import { fadeUp } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ComparisonTable — Feature comparison table.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{id: string, name: string, isRecommended?: boolean}>} plans
 * @prop {Array<{category: string, features: Array<{name: string, values: Record<string, boolean|string>}>}>} featureRows
 */
export default function ComparisonTable({
  eyebrow,
  title,
  description,
  plans = [],
  featureRows = [],
  loading = false,
  error = null,
  onRetry,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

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
        isEmpty={plans.length === 0 || featureRows.length === 0}
        onRetry={onRetry}
        emptyTitle="No Comparison Data"
        emptyDescription="Comparison details are currently unavailable."
      >
        <motion.div
          className="w-full overflow-x-auto pb-6 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide"
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? false : 'visible'}
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeUp}
        >
          <div className="min-w-[800px] w-full border border-border rounded-[var(--radius-xl)] bg-[var(--surface)] overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_repeat(auto-fit,minmax(0,1fr))] border-b border-border bg-[var(--surface-secondary)]/50">
              <div className="p-6 font-medium text-heading">Features</div>
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    'p-6 text-center font-heading font-medium text-heading border-l border-border',
                    plan.isRecommended && 'bg-primary text-[var(--surface)] relative'
                  )}
                >
                  {plan.isRecommended && (
                    <div className="absolute top-0 left-0 w-full text-[10px] uppercase tracking-wider font-bold py-1 bg-accent text-[var(--surface)]">
                      Recommended
                    </div>
                  )}
                  <span className={cn(plan.isRecommended && 'mt-2 block')}>{plan.name}</span>
                </div>
              ))}
            </div>

            {/* Table Body */}
            {featureRows.map((category, catIdx) => (
              <div key={catIdx}>
                {/* Category Header */}
                <div className="bg-[var(--surface-secondary)] px-6 py-3 text-body-sm font-semibold text-heading uppercase tracking-wider border-b border-border">
                  {category.category}
                </div>
                
                {/* Features */}
                {category.features.map((feature, featIdx) => (
                  <div
                    key={featIdx}
                    className="grid grid-cols-[2fr_repeat(auto-fit,minmax(0,1fr))] border-b border-border last:border-b-0 hover:bg-[var(--surface-secondary)]/30 transition-colors"
                  >
                    <div className="p-6 text-body text-[var(--muted)]">
                      {feature.name}
                    </div>
                    {plans.map((plan) => {
                      const value = feature.values[plan.id]
                      return (
                        <div
                          key={plan.id}
                          className={cn(
                            'p-6 text-center border-l border-border flex items-center justify-center',
                            plan.isRecommended && 'bg-primary/[0.02]'
                          )}
                        >
                          {typeof value === 'boolean' ? (
                            value ? (
                              <Check className="w-5 h-5 text-accent" />
                            ) : (
                              <Minus className="w-5 h-5 text-border" />
                            )
                          ) : (
                            <span className="text-body font-medium text-heading">{value}</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </SectionState>
    </SectionContainer>
  )
}
