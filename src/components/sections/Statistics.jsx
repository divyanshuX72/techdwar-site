import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import StatsCard from '@/components/cards/StatsCard'
import SectionState from './SectionState'

/**
 * Statistics — Grid of animated counters.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{value: number, prefix: string, suffix: string, label: string}>} stats
 */
export default function Statistics({
  eyebrow,
  title,
  description,
  stats = [],
  loading = false,
  error = null,
  onRetry,
  className,
  ...props
}) {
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
        isEmpty={stats.length === 0}
        onRetry={onRetry}
        emptyTitle="No Statistics Available"
        emptyDescription="We are currently compiling our latest data."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatsCard
              key={i}
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              label={stat.label}
              decimals={stat.value % 1 !== 0 ? 1 : 0}
            />
          ))}
        </div>
      </SectionState>
    </SectionContainer>
  )
}
