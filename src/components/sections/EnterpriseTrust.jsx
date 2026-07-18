import { motion } from 'framer-motion'
import {
  Shield, Eye, Layers, Headset,
  Code2, Database, Cloud as CloudIcon, Smartphone, Cpu, Globe,
  Server
} from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Subheading from '@/components/ui/Subheading'
import StatsCard from '@/components/cards/StatsCard'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * EnterpriseTrust — Cohesive trust section for the homepage.
 *
 * Sub-sections:
 * 1. Engineering Philosophy — statement block
 * 2. Business Metrics — animated counters
 * 3. Technology Stack — monochrome grid with hover
 * 4. Engineering Commitments — 4-item grid
 */

/* ─── Curated tech for trust context ───────────────────────── */
const TRUST_TECHNOLOGIES = [
  { name: 'React', icon: Code2 },
  { name: 'Next.js', icon: Globe },
  { name: 'Node.js', icon: Server },
  { name: 'Laravel', icon: Code2 },
  { name: 'Flutter', icon: Smartphone },
  { name: 'Python', icon: Cpu },
  { name: 'AWS', icon: CloudIcon },
  { name: 'Docker', icon: Database },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Firebase', icon: CloudIcon },
  { name: 'MySQL', icon: Database },
]

/* ─── Business Metrics ─────────────────────────────────────── */
const BUSINESS_METRICS = [
  { value: 120, suffix: '+', label: 'Projects Delivered' },
  { value: 6, suffix: '', label: 'Products Built' },
  { value: 15, suffix: '+', label: 'Industries Served' },
  { value: 24, suffix: 'hr', label: 'Support Response' },
  { value: 99.9, suffix: '%', label: 'Delivery On-Time' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 7, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Architecture Reviews' },
]

/* ─── Engineering Commitments ──────────────────────────────── */
const COMMITMENTS = [
  {
    icon: Shield,
    title: 'Security First',
    description: 'Every system is designed with encryption, access control, and compliance from the foundation — not as an afterthought.',
  },
  {
    icon: Eye,
    title: 'Transparent Development',
    description: 'You see every sprint, every decision, every trade-off. Full visibility from day one through long-term maintenance.',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    description: 'We build systems that handle 10x growth without re-architecture. Modular, documented, and ready to evolve.',
  },
  {
    icon: Headset,
    title: 'Long-Term Support',
    description: 'We maintain what we build. Ongoing monitoring, security patches, performance tuning, and dedicated support.',
  },
]

/* ═══════════════════════════════════════════════════════════ */
export default function EnterpriseTrust() {
  const prefersReducedMotion = useReducedMotion()

  const staggerProps = prefersReducedMotion
    ? {}
    : {
      variants: staggerContainer(0.08),
      initial: 'hidden',
      whileInView: 'visible',
      viewport: { once: true, margin: '-80px' },
    }

  const itemProps = prefersReducedMotion ? {} : { variants: fadeUp }

  return (
    <SectionContainer
      as="section"
      aria-labelledby="trust-heading"
      background="secondary"
    >
      {/* ─── 1. Engineering Philosophy ────────────────────── */}
      <motion.div
        className="max-w-3xl mb-20 lg:mb-24"
        {...staggerProps}
      >
        <motion.div {...itemProps} className="mb-4">
          <Subheading>Our Approach</Subheading>
        </motion.div>
        <motion.div {...itemProps}>
          <Heading
            level={2}
            size="h2"
            id="trust-heading"
            className="mb-5"
          >
            Engineering That Earns Trust
          </Heading>
        </motion.div>
        <motion.div {...itemProps}>
          <Paragraph size="lg" className="text-[var(--muted)] max-w-2xl">
            We don't just write code — we architect systems that organisations depend on.
            Every technical decision is evaluated for security, maintainability, and long-term
            business impact. Our engineering process is designed to earn your confidence
            through transparency, rigour, and consistent delivery.
          </Paragraph>
        </motion.div>
      </motion.div>

      {/* ─── 2. Business Metrics ──────────────────────────── */}
      <div className="mb-20 lg:mb-24">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-[var(--radius-xl)] overflow-hidden border border-border shadow-sm"
          {...staggerProps}
        >
          {BUSINESS_METRICS.map((stat) => (
            <motion.div key={stat.label} {...itemProps}>
              <StatsCard
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                duration={2}
                decimals={stat.value % 1 !== 0 ? 1 : 0}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ─── 3. Technology Stack ──────────────────────────── */}
      <div className="mb-20 lg:mb-24">
        <SectionHeader
          align="center"
          eyebrow="Technology Stack"
          title="Built With Industry-Leading Tools"
          description="We select each technology for its reliability, community support, and fit for enterprise-grade systems."
          maxWidth="36rem"
        />

        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3"
          {...staggerProps}
        >
          {TRUST_TECHNOLOGIES.map((tech) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={tech.name}
                {...itemProps}
                className={cn(
                  'flex flex-col items-center justify-center gap-2 p-4',
                  'rounded-[var(--radius-lg)] border border-border bg-[var(--surface)]',
                  'transition-all duration-300',
                  'hover:border-[var(--accent)]/40 hover:shadow-sm'
                )}
              >
                <Icon
                  className="w-5 h-5 text-[var(--muted)] transition-colors duration-300 group-hover:text-heading"
                  strokeWidth={1.5}
                />
                <span className="text-[10px] font-medium text-[var(--muted)] text-center leading-tight">
                  {tech.name}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* ─── 4. Engineering Commitments ───────────────────── */}
      <div>
        <SectionHeader
          align="center"
          eyebrow="Our Commitments"
          title="Principles We Build On"
          maxWidth="32rem"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          {...staggerProps}
        >
          {COMMITMENTS.map((commitment) => {
            const Icon = commitment.icon
            return (
              <motion.div
                key={commitment.title}
                {...itemProps}
                className={cn(
                  'flex flex-col p-6 lg:p-8',
                  'rounded-[var(--radius-xl)] border border-border bg-[var(--surface)]',
                  'transition-all duration-300',
                  'hover:border-[var(--accent)]/30 hover:-translate-y-0.5 hover:shadow-sm'
                )}
              >
                <div className="flex items-center justify-center w-10 h-10 mb-5 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] text-heading">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <Heading level={4} size="h5" className="mb-2">
                  {commitment.title}
                </Heading>
                <Paragraph size="sm" color="muted" className="leading-relaxed">
                  {commitment.description}
                </Paragraph>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SectionContainer>
  )
}
