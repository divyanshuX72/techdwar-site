import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import SectionState from './SectionState'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ServiceGrid — Grid of detailed service offerings with links.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{icon: ReactNode, title: string, description: string, href: string}>} services
 */
export default function ServiceGrid({
  eyebrow,
  title,
  description,
  services = [],
  loading = false,
  error = null,
  onRetry,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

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
        />
      )}

      <SectionState
        loading={loading}
        error={error}
        isEmpty={services.length === 0}
        onRetry={onRetry}
        emptyTitle="No Services Available"
        emptyDescription="We are currently updating our service offerings."
      >
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full"
          {...motionWrapperProps}
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={prefersReducedMotion ? {} : fadeUp}
              className="group relative flex flex-col p-8 bg-[var(--surface)] border border-border rounded-[var(--radius-xl)] transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="mb-6 p-3 bg-[var(--surface-secondary)] rounded-[var(--radius-lg)] w-fit text-heading group-hover:text-accent transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-h5 font-heading font-semibold text-heading mb-3">
                {service.title}
              </h3>
              <p className="text-body text-[var(--muted)] mb-8 flex-grow">
                {service.description}
              </p>
              
              {service.href && (
                <Link
                  to={service.href}
                  className="inline-flex items-center text-body-sm font-semibold text-heading group-hover:text-accent transition-colors"
                >
                  Learn more
                  <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </motion.div>
          ))}
        </motion.div>
      </SectionState>
    </SectionContainer>
  )
}
