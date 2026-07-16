import { Quote } from 'lucide-react'
import { cn } from '@/utils/cn'
import Card from './Card'
import Paragraph from '@/components/ui/Paragraph'

/**
 * TestimonialCard — Quote with avatar, name, role, and company.
 * Minimal, editorial design.
 *
 * @prop {string} quote — Testimonial text
 * @prop {string} name — Person's name
 * @prop {string} role — Job title
 * @prop {string} company — Company name
 * @prop {string} avatar — Avatar image URL (optional)
 */
export default function TestimonialCard({
  quote,
  name,
  role,
  company,
  avatar,
  className,
  ...props
}) {
  return (
    <Card className={cn('flex flex-col', className)} {...props}>
      {/* Quote icon */}
      <Quote
        className="h-8 w-8 text-accent/30 mb-6 shrink-0"
        strokeWidth={1}
      />

      {/* Quote text */}
      {quote && (
        <Paragraph size="lg" className="mb-8 flex-1 text-heading font-medium leading-relaxed">
          &ldquo;{quote}&rdquo;
        </Paragraph>
      )}

      {/* Attribution */}
      <div className="flex items-center gap-3 pt-6 border-t border-border">
        {avatar && (
          <img
            src={avatar}
            alt={name}
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover"
          />
        )}

        <div>
          {name && (
            <p className="text-body-sm font-semibold text-heading">
              {name}
            </p>
          )}
          {(role || company) && (
            <p className="text-body-sm text-[var(--muted)]">
              {role}{role && company && ' · '}{company}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}
