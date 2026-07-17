import { motion } from 'framer-motion'
import { ArrowRight, Globe, Smartphone, Building2, Cloud, Workflow, RefreshCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { services } from '@/data/services'

/**
 * ServicesShowcase — Homepage services section.
 *
 * Each card communicates Problem → Solution → Technology → Outcome.
 * Uses data from services.js. Responsive enterprise grid.
 * Not a generic list — a capability demonstration.
 */

/* ─── Icon resolver ────────────────────────────────────────── */
const ICON_MAP = {
  Globe,
  Smartphone,
  Building2,
  Cloud,
  Workflow,
  RefreshCcw,
}

function resolveIcon(iconName) {
  return ICON_MAP[iconName] || Globe
}

/* ─── Service Card ─────────────────────────────────────────── */
function ServiceCard({ service, motionProps }) {
  const Icon = resolveIcon(service.icon)
  const techDisplay = service.techStack?.slice(0, 4) || []

  return (
    <motion.div
      {...motionProps}
      className="group relative flex flex-col h-full"
    >
      <div
        className={cn(
          'flex flex-col h-full p-7 lg:p-8',
          'rounded-[var(--radius-xl)] border border-border bg-[var(--surface)]',
          'transition-all duration-300',
          'hover:border-[var(--accent)]/30 hover:shadow-md hover:-translate-y-[3px]'
        )}
      >
        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 mb-6 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] text-heading group-hover:text-[var(--accent)] transition-colors duration-300">
          <Icon className="w-5 h-5" strokeWidth={1.5} />
        </div>

        {/* Service name */}
        <Heading level={3} size="h5" className="mb-3">
          {service.name}
        </Heading>

        {/* Problem/solution description */}
        <Paragraph size="sm" color="muted" className="mb-6 flex-grow leading-relaxed">
          {service.shortDescription}
        </Paragraph>

        {/* Technology tags */}
        {techDisplay.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-6">
            {techDisplay.map((tech) => (
              <span
                key={tech}
                className={cn(
                  'inline-block px-2.5 py-1 text-[10px] font-medium',
                  'rounded-full border border-border text-[var(--muted)]',
                  'transition-colors duration-200',
                  'group-hover:border-[var(--accent)]/20 group-hover:text-heading'
                )}
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* CTA link */}
        <Link
          to={`/services/${service.slug}`}
          className={cn(
            'inline-flex items-center text-body-sm font-semibold text-heading',
            'group-hover:text-[var(--accent)] transition-colors duration-200'
          )}
        >
          Explore Service
          <ArrowRight
            className="ml-2 w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </Link>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
export default function ServicesShowcase() {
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
      aria-labelledby="services-heading"
    >
      <SectionHeader
        align="center"
        eyebrow="What We Build"
        title="Enterprise Software, Engineered Right"
        description="From healthcare platforms to cloud infrastructure — we deliver systems that organisations depend on."
        headingLevel={2}
        maxWidth="38rem"
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        {...staggerProps}
      >
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            motionProps={itemProps}
          />
        ))}
      </motion.div>
    </SectionContainer>
  )
}
