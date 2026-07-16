import { cn } from '@/utils/cn'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'

/**
 * TimelineCard — Year/date marker + content.
 * Used for company history, project milestones, or process timelines.
 *
 * @prop {string} year — Year or date label
 * @prop {string} title — Event heading
 * @prop {string} description — Event description
 * @prop {boolean} isLast — Whether this is the last item (hides connector line)
 */
export default function TimelineCard({
  year,
  title,
  description,
  isLast = false,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'relative flex gap-6 lg:gap-10',
        !isLast && 'pb-12',
        className
      )}
      {...props}
    >
      {/* Timeline rail */}
      <div className="flex flex-col items-center shrink-0">
        {/* Dot */}
        <div className="w-3 h-3 rounded-full bg-accent border-2 border-[var(--bg-primary)] ring-2 ring-accent/30 z-[1]" />

        {/* Connector line */}
        {!isLast && (
          <div className="w-px flex-1 bg-border mt-2" />
        )}
      </div>

      {/* Content */}
      <div className="pb-2 -mt-0.5">
        {year && (
          <span className="text-caption text-accent mb-2 block">
            {year}
          </span>
        )}

        {title && (
          <Heading level={4} size="h5" className="mb-2">
            {title}
          </Heading>
        )}

        {description && (
          <Paragraph size="sm" color="muted">
            {description}
          </Paragraph>
        )}
      </div>
    </div>
  )
}
