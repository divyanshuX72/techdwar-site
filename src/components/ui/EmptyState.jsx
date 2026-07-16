import { cn } from '@/utils/cn'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { Inbox } from 'lucide-react'

/**
 * EmptyState — Placeholder when no data is available.
 *
 * @prop {string} title
 * @prop {string} description
 * @prop {React.ReactNode} icon
 * @prop {string} actionLabel
 * @prop {Function} onAction
 */
export default function EmptyState({
  title = 'No Data Available',
  description = 'There is currently no data to display in this section.',
  icon,
  actionLabel,
  onAction,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center',
        'py-16 px-6 border border-dashed border-border rounded-[var(--radius-xl)]',
        'bg-[var(--surface-secondary)]/50',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-[var(--surface)] text-[var(--muted)] shadow-sm">
        {icon || <Inbox className="w-8 h-8" strokeWidth={1.5} />}
      </div>
      
      <Heading level={3} size="h5" className="mb-2">
        {title}
      </Heading>
      
      <Paragraph size="md" color="muted" className="max-w-md mb-6">
        {description}
      </Paragraph>
      
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
