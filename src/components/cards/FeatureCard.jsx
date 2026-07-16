import { cn } from '@/utils/cn'
import Card from './Card'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'

/**
 * FeatureCard — Icon + heading + description.
 * Clean, minimal layout for features/services.
 *
 * @prop {React.ReactNode} icon — Lucide icon element
 * @prop {string} title — Feature heading
 * @prop {string} description — Feature description
 */
export default function FeatureCard({
  icon,
  title,
  description,
  className,
  ...props
}) {
  return (
    <Card
      hoverable
      className={cn('flex flex-col', className)}
      {...props}
    >
      {icon && (
        <div className="flex items-center justify-center w-12 h-12 mb-6 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] text-heading">
          {icon}
        </div>
      )}

      {title && (
        <Heading level={4} size="h5" className="mb-3">
          {title}
        </Heading>
      )}

      {description && (
        <Paragraph size="sm" color="muted">
          {description}
        </Paragraph>
      )}
    </Card>
  )
}
