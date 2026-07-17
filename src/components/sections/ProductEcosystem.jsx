import { motion } from 'framer-motion'
import {
  Activity, Users, Cloud, Zap, CheckCircle2,
  BarChart3, Server, Heart, ArrowUpRight
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ProductEcosystem — Layered, overlapping dashboard cards
 * representing TechDwar's product verticals.
 *
 * All rendered as styled divs (CSS only, no images).
 * Monochrome base with subtle accent highlights.
 * Supports mouse parallax via style prop from parent.
 */

/* ─── Mini chart bars (decorative) ─────────────────────────── */
function MiniChart({ values = [60, 85, 45, 90, 70], className }) {
  return (
    <div className={cn('flex items-end gap-1', className)} aria-hidden="true">
      {values.map((h, i) => (
        <div
          key={i}
          className="w-2 rounded-sm bg-[var(--border-color)]"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

/* ─── Status dot ───────────────────────────────────────────── */
function StatusDot({ active = true }) {
  return (
    <span
      className={cn(
        'inline-block w-1.5 h-1.5 rounded-full',
        active ? 'bg-[var(--success)]' : 'bg-[var(--muted)]'
      )}
      aria-hidden="true"
    />
  )
}

/* ─── Metric row ───────────────────────────────────────────── */
function MetricRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] text-[var(--muted)]">{label}</span>
      <span className="text-[11px] font-medium text-heading">{value}</span>
    </div>
  )
}

/* ─── Dashboard Cards ──────────────────────────────────────── */

function HealthcareCard({ className, style }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-border bg-[var(--surface)] p-4 shadow-md',
        'w-[240px]',
        className
      )}
      style={style}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Heart className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.5} />
          <span className="text-[11px] font-semibold text-heading">Healthcare</span>
        </div>
        <StatusDot />
      </div>
      <div className="flex items-center gap-3 mb-3">
        <div className="text-h4 font-heading font-bold text-heading leading-none">847</div>
        <div className="flex items-center gap-0.5 text-[10px] text-[var(--success)]">
          <ArrowUpRight className="w-3 h-3" strokeWidth={2} />
          12%
        </div>
      </div>
      <div className="space-y-1.5">
        <MetricRow label="Active Patients" value="2,341" />
        <MetricRow label="Uptime" value="99.97%" />
      </div>
    </div>
  )
}

function AnalyticsCard({ className, style }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-border bg-[var(--surface)] p-4 shadow-sm',
        'w-[200px]',
        className
      )}
      style={style}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 className="w-3.5 h-3.5 text-heading" strokeWidth={1.5} />
        <span className="text-[11px] font-semibold text-heading">Analytics</span>
      </div>
      <MiniChart values={[40, 65, 85, 55, 90, 70, 80]} className="h-12 mb-3" />
      <div className="space-y-1.5">
        <MetricRow label="Events / sec" value="14.2K" />
        <MetricRow label="Latency" value="23ms" />
      </div>
    </div>
  )
}

function CloudCard({ className, style }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-border glass-surface p-4 shadow-lg',
        'w-[220px]',
        className
      )}
      style={style}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Cloud className="w-3.5 h-3.5 text-heading" strokeWidth={1.5} />
          <span className="text-[11px] font-semibold text-heading">Cloud Platform</span>
        </div>
        <div className="flex gap-1">
          <StatusDot active />
          <StatusDot active />
          <StatusDot active />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          { label: 'CPU', value: '24%' },
          { label: 'Memory', value: '61%' },
          { label: 'Network', value: '3.2G' },
        ].map((m) => (
          <div key={m.label} className="text-center">
            <div className="text-[10px] text-[var(--muted)] mb-0.5">{m.label}</div>
            <div className="text-[11px] font-semibold text-heading">{m.value}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5">
        <Server className="w-3 h-3 text-[var(--muted)]" strokeWidth={1.5} />
        <span className="text-[10px] text-[var(--muted)]">12 instances — all healthy</span>
      </div>
    </div>
  )
}

function AutomationCard({ className, style }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-border bg-[var(--surface)] p-4 shadow-sm',
        'w-[190px]',
        className
      )}
      style={style}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.5} />
        <span className="text-[11px] font-semibold text-heading">Automation</span>
      </div>
      <div className="space-y-2">
        {[
          { step: 'Ingest', done: true },
          { step: 'Validate', done: true },
          { step: 'Transform', done: true },
          { step: 'Deploy', done: false },
        ].map((s) => (
          <div key={s.step} className="flex items-center gap-2">
            <CheckCircle2
              className={cn(
                'w-3.5 h-3.5',
                s.done ? 'text-[var(--success)]' : 'text-[var(--border-color)]'
              )}
              strokeWidth={1.5}
            />
            <span className={cn(
              'text-[11px]',
              s.done ? 'text-heading' : 'text-[var(--muted)]'
            )}>
              {s.step}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Main Component ───────────────────────────────────────── */
export default function ProductEcosystem({ parallaxStyle, className }) {
  const prefersReducedMotion = useReducedMotion()

  const cardEntrance = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30, scale: 0.95 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: {
            duration: 0.8,
            delay: 0.6 + delay,
            ease: [0.16, 1, 0.3, 1],
          },
        }

  return (
    <div
      className={cn(
        'relative w-full h-full min-h-[400px] lg:min-h-[500px]',
        className
      )}
      aria-hidden="true"
    >
      {/* Healthcare — top left, primary card */}
      <motion.div
        {...cardEntrance(0)}
        className={cn(
          'absolute top-0 left-0 z-30',
          !prefersReducedMotion && 'float-idle'
        )}
        style={parallaxStyle?.(0.6)}
      >
        <HealthcareCard />
      </motion.div>

      {/* Analytics — top right, offset down */}
      <motion.div
        {...cardEntrance(0.12)}
        className={cn(
          'absolute top-16 right-0 z-20',
          !prefersReducedMotion && 'float-idle-delayed'
        )}
        style={parallaxStyle?.(0.4)}
      >
        <AnalyticsCard />
      </motion.div>

      {/* Cloud — center, glass surface */}
      <motion.div
        {...cardEntrance(0.24)}
        className={cn(
          'absolute top-[45%] left-[10%] z-40',
          !prefersReducedMotion && 'float-idle-slow'
        )}
        style={parallaxStyle?.(0.8)}
      >
        <CloudCard />
      </motion.div>

      {/* Automation — bottom right */}
      <motion.div
        {...cardEntrance(0.36)}
        className={cn(
          'absolute bottom-4 right-[5%] z-10',
          !prefersReducedMotion && 'float-idle'
        )}
        style={parallaxStyle?.(0.3)}
      >
        <AutomationCard />
      </motion.div>
    </div>
  )
}
