import { motion } from 'framer-motion'
import {
  Search, Layers, Palette, Code2, ShieldCheck,
  Rocket, Headset
} from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * EngineeringProcess — 7-stage storytelling layout.
 *
 * Avoids traditional timelines. Uses editorial cards
 * with stage numbers, icons, and sub-items.
 * Alternating alignment on desktop for visual rhythm.
 */

const STAGES = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description: 'We start by understanding your business, not your feature list. Goals, constraints, users, and risks are mapped before a single line of code.',
    items: ['Business goals & KPIs', 'User research', 'Requirements engineering', 'Risk analysis'],
  },
  {
    number: '02',
    icon: Layers,
    title: 'Architecture',
    description: 'System design that anticipates scale. Every technology choice is justified, documented, and reviewed.',
    items: ['System design', 'Technology selection', 'Scalability planning', 'Security architecture'],
  },
  {
    number: '03',
    icon: Palette,
    title: 'Design',
    description: 'Interfaces that people understand without instructions. Validated through prototypes before engineering begins.',
    items: ['UX strategy', 'UI design system', 'Interactive prototypes', 'Accessibility review'],
  },
  {
    number: '04',
    icon: Code2,
    title: 'Engineering',
    description: 'Clean, tested, documented code. Frontend, backend, APIs, databases, and cloud infrastructure built in parallel sprints.',
    items: ['Frontend & backend', 'API development', 'Database design', 'Cloud infrastructure'],
  },
  {
    number: '05',
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description: 'Every feature is tested manually and automatically. Performance, security, and accessibility are verified, not assumed.',
    items: ['Manual & automated testing', 'Performance benchmarks', 'Security audits', 'Accessibility compliance'],
  },
  {
    number: '06',
    icon: Rocket,
    title: 'Deployment',
    description: 'Zero-downtime releases with automated pipelines. Monitoring and alerting from day one.',
    items: ['CI/CD pipelines', 'Cloud provisioning', 'Monitoring & alerts', 'Documentation'],
  },
  {
    number: '07',
    icon: Headset,
    title: 'Support',
    description: 'We maintain what we build. Continuous improvement, security patches, and feature updates as your business evolves.',
    items: ['Ongoing maintenance', 'Performance tuning', 'Feature updates', 'Long-term partnership'],
  },
]

/* ─── Stage Card ───────────────────────────────────────────── */

function StageCard({ stage, index }) {
  const prefersReducedMotion = useReducedMotion()
  const Icon = stage.icon
  const isEven = index % 2 === 0

  return (
    <motion.div
      variants={prefersReducedMotion ? {} : fadeUp}
      className={cn(
        'relative grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-start',
        !isEven && 'lg:grid-flow-col-dense'
      )}
    >
      {/* Content */}
      <div className={cn('flex flex-col', !isEven && 'lg:col-start-2')}>
        {/* Number + Icon row */}
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[11px] font-mono font-semibold text-[var(--accent)] tracking-wider">
            {stage.number}
          </span>
          <div className="w-px h-4 bg-[var(--border-color)]" />
          <div className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-md)] bg-[var(--bg-secondary)]">
            <Icon className="w-4 h-4 text-heading" strokeWidth={1.5} />
          </div>
        </div>

        <Heading level={4} size="h4" className="mb-3">
          {stage.title}
        </Heading>

        <Paragraph size="base" color="muted" className="mb-5 max-w-md leading-relaxed">
          {stage.description}
        </Paragraph>

        {/* Sub-items */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          {stage.items.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="text-body-sm text-heading">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Visual: Progress bar + connector */}
      <div className={cn(
        'hidden lg:flex flex-col items-center justify-start pt-2',
        !isEven && 'lg:col-start-1'
      )}>
        {/* Stage indicator */}
        <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-2 border-border bg-[var(--surface)]">
          <span className="text-h5 font-heading font-bold text-heading">{stage.number}</span>
        </div>
        {/* Connector line */}
        {index < STAGES.length - 1 && (
          <div className="w-px flex-1 min-h-[40px] bg-[var(--border-color)] mt-3" />
        )}
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
export default function EngineeringProcess() {
  const prefersReducedMotion = useReducedMotion()

  const staggerProps = prefersReducedMotion
    ? {}
    : {
      variants: staggerContainer(0.12),
      initial: 'hidden',
      whileInView: 'visible',
      viewport: { once: true, margin: '-60px' },
    }

  return (
    <SectionContainer
      as="section"
      aria-labelledby="process-heading"
    >
      <SectionHeader
        align="left"
        eyebrow="Engineering Process"
        title="How We Build Reliable Software"
        description="A structured lifecycle that turns business requirements into production-ready systems. Every phase has clear deliverables and quality gates."
        headingLevel={2}
        maxWidth="40rem"
      />

      <motion.div className="space-y-16 lg:space-y-20" {...staggerProps}>
        {STAGES.map((stage, i) => (
          <StageCard key={stage.number} stage={stage} index={i} />
        ))}
      </motion.div>
    </SectionContainer>
  )
}
