import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Heart, CreditCard, Building2, Cpu,
  Users, Shield, BarChart3, Clock, Zap
} from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Badge from '@/components/ui/Badge'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * CaseStudies — Engineering proof, not marketing claims.
 *
 * Real TechDwar projects with business challenge,
 * solution, technology, and impact.
 */

const CASE_STUDIES = [
  {
    id: 'dentalone',
    name: 'DentalOne',
    icon: Heart,
    status: 'Live',
    statusVariant: 'success',
    industry: 'Healthcare',
    challenge: 'Dental clinics managing patient records, scheduling, billing, and inventory across disconnected tools — leading to missed appointments and billing errors.',
    solution: 'Unified practice management platform with integrated scheduling, treatment planning, automated billing, and real-time analytics.',
    impact: [
      { metric: '40%', label: 'Fewer no-shows' },
      { metric: '90%', label: 'Fewer billing errors' },
      { metric: '2hrs', label: 'Saved daily per staff' },
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    href: '/products/dentalone',
  },
  {
    id: 'paynest-pro',
    name: 'PayNest Pro',
    icon: CreditCard,
    status: 'Beta',
    statusVariant: 'warning',
    industry: 'HR & Payroll',
    challenge: 'Indian SMBs processing payroll manually — miscalculating PF, ESI, and TDS deductions, leading to compliance penalties and delayed salaries.',
    solution: 'Automated payroll engine with real-time compliance updates, employee self-service, and one-click salary disbursement.',
    impact: [
      { metric: '<10min', label: 'Payroll for 500 employees' },
      { metric: '60%', label: 'Reduced HR workload' },
      { metric: '0', label: 'Compliance penalties' },
    ],
    techStack: ['React', 'Laravel', 'MySQL', 'Docker'],
    href: '/products/paynest-pro',
  },
  {
    id: 'bluehaven',
    name: 'BlueHaven',
    icon: Building2,
    status: 'In Development',
    statusVariant: 'outline',
    industry: 'Real Estate',
    challenge: 'Property developers managing leads, site visits, bookings, and documentation through spreadsheets and WhatsApp groups.',
    solution: 'End-to-end real estate CRM with lead tracking, automated follow-ups, booking management, and document generation.',
    impact: [
      { metric: '3×', label: 'Lead conversion rate' },
      { metric: '70%', label: 'Faster documentation' },
      { metric: '100%', label: 'Digital paper trail' },
    ],
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'AWS'],
    href: '/contact',
  },
  {
    id: 'ai-medicine',
    name: 'AI Medicine Inventory',
    icon: Cpu,
    status: 'In Development',
    statusVariant: 'outline',
    industry: 'Healthcare / Pharmacy',
    challenge: 'Pharmacies and hospitals losing revenue to expired stock, manual reordering, and inaccurate inventory tracking.',
    solution: 'AI-driven inventory management that predicts demand, automates reordering, tracks expiry dates, and minimises wastage.',
    impact: [
      { metric: '35%', label: 'Reduced wastage' },
      { metric: '95%', label: 'Stock accuracy' },
      { metric: '2×', label: 'Inventory turnover' },
    ],
    techStack: ['Python', 'React', 'PostgreSQL', 'Docker'],
    href: '/contact',
  },
]

/* ─── Case Study Card ──────────────────────────────────────── */

function CaseStudyCard({ study, motionProps }) {
  const Icon = study.icon

  return (
    <motion.div {...motionProps} className="group">
      <div
        className={cn(
          'flex flex-col h-full p-7 lg:p-8',
          'rounded-[var(--radius-xl)] border border-border bg-[var(--surface)]',
          'transition-all duration-300',
          'hover:border-[var(--accent)]/30 hover:shadow-md hover:-translate-y-[3px]'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-md)] bg-[var(--bg-secondary)]">
              <Icon className="w-4 h-4 text-heading" strokeWidth={1.5} />
            </div>
            <div>
              <Heading level={4} size="h5" className="leading-tight">
                {study.name}
              </Heading>
              <span className="text-[10px] text-[var(--muted)]">{study.industry}</span>
            </div>
          </div>
          <Badge variant={study.statusVariant} size="sm">{study.status}</Badge>
        </div>

        {/* Challenge */}
        <div className="mb-5">
          <span className="text-[10px] font-semibold text-[var(--muted)] uppercase tracking-wider">Challenge</span>
          <Paragraph size="sm" color="muted" className="mt-1 leading-relaxed">
            {study.challenge}
          </Paragraph>
        </div>

        {/* Solution */}
        <div className="mb-6">
          <span className="text-[10px] font-semibold text-[var(--muted)] uppercase tracking-wider">Solution</span>
          <Paragraph size="sm" className="mt-1 leading-relaxed">
            {study.solution}
          </Paragraph>
        </div>

        {/* Impact metrics */}
        <div className="grid grid-cols-3 gap-3 mb-6 pt-5 border-t border-border">
          {study.impact.map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-h5 font-heading font-bold text-heading leading-none mb-1">
                {m.metric}
              </div>
              <div className="text-[10px] text-[var(--muted)]">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Tech + CTA */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <div className="flex flex-wrap gap-1">
            {study.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[9px] font-medium rounded-full border border-border text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            to={study.href}
            className="inline-flex items-center text-body-sm font-semibold text-heading group-hover:text-[var(--accent)] transition-colors duration-200 shrink-0 ml-3"
          >
            View
            <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
export default function CaseStudies() {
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
      aria-labelledby="case-studies-heading"
      background="secondary"
    >
      <SectionHeader
        align="left"
        eyebrow="Case Studies"
        title="Engineering in Practice"
        description="Real projects with real business impact. Each built with the same structured process and engineering discipline."
        headingLevel={2}
        maxWidth="38rem"
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        {...staggerProps}
      >
        {CASE_STUDIES.map((study) => (
          <CaseStudyCard
            key={study.id}
            study={study}
            motionProps={itemProps}
          />
        ))}
      </motion.div>
    </SectionContainer>
  )
}
