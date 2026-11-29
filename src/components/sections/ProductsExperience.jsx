import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Users, Calendar, FileText, CreditCard,
  ArrowRight, CheckCircle2, Shield, Zap,
  BarChart3, Clock, Package, MessageSquare,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Subheading from '@/components/ui/Subheading'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { products } from '@/data/products'

/**
 * ProductsExperience — Homepage products section.
 *
 * Structure:
 * 1. Section header
 * 2. Featured product (DentalOne) — full-width editorial showcase
 * 3. Supporting products — compact cards
 */

/* ─── DentalOne Dashboard Preview (CSS only) ──────────────── */

function DentalDashboard() {
  return (
    <div
      className="relative w-full aspect-[16/10] rounded-[var(--radius-xl)] border border-border bg-[var(--surface)] shadow-lg overflow-hidden"
      aria-hidden="true"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-[var(--bg-secondary)]">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="text-[11px] font-semibold text-heading">DentalOne</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-[var(--muted)]">Dr. Sharma</span>
          <div className="w-6 h-6 rounded-full bg-[var(--border-color)]" />
        </div>
      </div>

      <div className="flex h-[calc(100%-44px)]">
        {/* Sidebar */}
        <div className="hidden sm:flex flex-col w-[140px] border-r border-border py-3 px-3 gap-0.5 bg-[var(--bg-primary)]">
          {[
            { icon: BarChart3, label: 'Dashboard', active: true },
            { icon: Users, label: 'Patients' },
            { icon: Calendar, label: 'Schedule' },
            { icon: FileText, label: 'Records' },
            { icon: CreditCard, label: 'Billing' },
            { icon: Package, label: 'Inventory' },
          ].map((item) => (
            <div
              key={item.label}
              className={cn(
                'flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--radius-md)] text-[10px]',
                item.active
                  ? 'bg-[var(--accent)]/8 text-[var(--accent)] font-semibold'
                  : 'text-[var(--muted)]'
              )}
            >
              <item.icon className="w-3 h-3" strokeWidth={1.5} />
              {item.label}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 space-y-3 overflow-hidden">
          {/* Metric row */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Today', value: '14', sub: 'Appointments' },
              { label: 'Active', value: '2,341', sub: 'Patients' },
              { label: 'Revenue', value: '₹4.2L', sub: 'This month' },
              { label: 'No-shows', value: '3%', sub: '↓ 40%' },
            ].map((m) => (
              <div key={m.label} className="rounded-[var(--radius-md)] border border-border p-2.5 bg-[var(--bg-primary)]">
                <div className="text-[9px] text-[var(--muted)] mb-0.5">{m.label}</div>
                <div className="text-[14px] font-bold text-heading leading-none">{m.value}</div>
                <div className="text-[8px] text-[var(--muted)] mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Appointments list */}
          <div className="rounded-[var(--radius-md)] border border-border bg-[var(--bg-primary)] p-3">
            <div className="text-[10px] font-semibold text-heading mb-2">Today's Schedule</div>
            {[
              { time: '09:00', name: 'Priya Patel', type: 'Root Canal', status: 'done' },
              { time: '10:30', name: 'Rahul Kumar', type: 'Cleaning', status: 'active' },
              { time: '11:30', name: 'Anita Singh', type: 'Crown Fitting', status: 'pending' },
            ].map((apt) => (
              <div key={apt.time} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-[var(--muted)] w-8">{apt.time}</span>
                  <span className="text-[10px] font-medium text-heading">{apt.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-[var(--muted)]">{apt.type}</span>
                  <span className={cn(
                    'w-1.5 h-1.5 rounded-full',
                    apt.status === 'done' && 'bg-[var(--success)]',
                    apt.status === 'active' && 'bg-[var(--accent)]',
                    apt.status === 'pending' && 'bg-[var(--border-color)]',
                  )} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Featured Product ─────────────────────────────────────── */

function FeaturedProduct({ product }) {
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

  const highlights = [
    { icon: Clock, text: 'Reduce no-shows by 40%' },
    { icon: Zap, text: 'Cut billing errors by 90%' },
    { icon: Shield, text: 'Healthcare-grade security' },
    { icon: Users, text: '2,300+ active patients managed' },
  ]

  return (
    <div className="mb-20 lg:mb-28">
      {/* Two-column editorial layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* Left: Content */}
        <motion.div className="flex flex-col" {...staggerProps}>
          <motion.div {...itemProps} className="flex items-center gap-3 mb-5">
            <Badge variant="accent">Flagship Product</Badge>
            <Badge variant="success" size="sm">Live</Badge>
          </motion.div>

          <motion.div {...itemProps}>
            <Heading level={3} size="h2" className="mb-4">
              {product.name}
            </Heading>
          </motion.div>

          <motion.div {...itemProps}>
            <Paragraph size="lg" color="muted" className="mb-8 max-w-lg">
              {product.tagline} {product.solution.split('.')[0]}.
            </Paragraph>
          </motion.div>

          {/* Outcome highlights */}
          <motion.div {...itemProps} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {highlights.map((h) => (
              <div key={h.text} className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-[var(--radius-md)] bg-[var(--bg-secondary)]">
                  <h.icon className="w-4 h-4 text-heading" strokeWidth={1.5} />
                </div>
                <span className="text-body-sm font-medium text-heading">{h.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Technology summary */}
          <motion.div {...itemProps} className="flex flex-wrap items-center gap-1.5 mb-8">
            {['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'].map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[10px] font-medium rounded-full border border-border text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div {...itemProps} className="flex flex-wrap gap-3">
            <Button
              as={Link}
              to={`/products/${product.slug}`}
              variant="primary"
              size="lg"
              arrow
            >
              View Product
            </Button>
            <Button
              as={Link}
              to={`/contact?intent=demo&product=${product.slug}`}
              state={{ source: '/' }}
              variant="outline"
              size="lg"
            >
              Request Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: Dashboard preview */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <DentalDashboard />

          {/* Target industries */}
          <div className="flex items-center gap-4 mt-4 px-1">
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider">Built for</span>
            <div className="flex gap-2">
              {['Dental Clinics', 'Healthcare', 'Multi-Location Practices'].map((ind) => (
                <span key={ind} className="text-[10px] font-medium text-heading">{ind}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

/* ─── Supporting Product Card ──────────────────────────────── */

const STATUS_MAP = {
  live: { variant: 'success', label: 'Live' },
  beta: { variant: 'warning', label: 'Beta' },
  'coming-soon': { variant: 'outline', label: 'Coming Soon' },
}

function SupportingProductCard({ product, motionProps }) {
  const status = STATUS_MAP[product.status] || STATUS_MAP.live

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
        <div className="flex items-center justify-between mb-5">
          <Heading level={4} size="h5">{product.name}</Heading>
          <Badge variant={status.variant} size="sm">{status.label}</Badge>
        </div>

        <Paragraph size="sm" color="muted" className="mb-6 flex-grow leading-relaxed">
          {product.tagline}
        </Paragraph>

        {/* Key benefits — top 3 */}
        <div className="space-y-2 mb-6">
          {product.benefits?.slice(0, 3).map((b) => (
            <div key={b} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" strokeWidth={1.5} />
              <span className="text-[11px] text-heading leading-snug">{b}</span>
            </div>
          ))}
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="inline-flex items-center text-body-sm font-semibold text-heading group-hover:text-[var(--accent)] transition-colors duration-200"
        >
          Learn More
          <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
        </Link>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
export default function ProductsExperience() {
  const prefersReducedMotion = useReducedMotion()

  const featured = products.find((p) => p.id === 'dentalone')
  const supporting = products.filter((p) => p.id !== 'dentalone')

  const staggerProps = prefersReducedMotion
    ? {}
    : {
      variants: staggerContainer(0.12),
      initial: 'hidden',
      whileInView: 'visible',
      viewport: { once: true, margin: '-80px' },
    }

  const itemProps = prefersReducedMotion ? {} : { variants: fadeUp }

  return (
    <SectionContainer
      as="section"
      aria-labelledby="products-heading"
      background="secondary"
    >
      <SectionHeader
        align="left"
        eyebrow="Our Products"
        title="Software We've Engineered"
        description="Real products solving real business problems. Built with the same engineering rigour we bring to every client project."
        headingLevel={2}
        maxWidth="38rem"
      />

      {featured && <FeaturedProduct product={featured} />}

      {supporting.length > 0 && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          {...staggerProps}
        >
          {supporting.map((product) => (
            <SupportingProductCard
              key={product.id}
              product={product}
              motionProps={itemProps}
            />
          ))}
        </motion.div>
      )}
    </SectionContainer>
  )
}
