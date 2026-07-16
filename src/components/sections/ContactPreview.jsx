import { motion } from 'framer-motion'
import { MapPin, Mail, Phone } from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Subheading from '@/components/ui/Subheading'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ContactPreview — Compact contact section for non-contact pages.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {string} email
 * @prop {string} phone
 * @prop {string} address
 * @prop {string} buttonLabel
 * @prop {string} buttonHref
 * @prop {React.ReactNode} mapPlaceholder — Optional visual element right side
 */
export default function ContactPreview({
  eyebrow,
  title,
  description,
  email,
  phone,
  address,
  buttonLabel,
  buttonHref,
  mapPlaceholder,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  const motionWrapperProps = prefersReducedMotion ? {} : {
    variants: staggerContainer(0.1),
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, margin: '-80px' }
  }

  const itemProps = prefersReducedMotion ? {} : { variants: fadeUp }

  return (
    <SectionContainer className={className} {...props}>
      <div className={cn('grid grid-cols-1 gap-12 lg:gap-20 items-center', mapPlaceholder ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto')}>
        
        {/* Content Side */}
        <motion.div
          className={cn('flex flex-col', !mapPlaceholder && 'text-center items-center')}
          {...motionWrapperProps}
        >
          {eyebrow && (
            <motion.div {...itemProps} className="mb-4">
              <Subheading>{eyebrow}</Subheading>
            </motion.div>
          )}

          <motion.div {...itemProps}>
            <Heading level={2} size="h2" className="mb-6">
              {title}
            </Heading>
          </motion.div>

          <motion.div {...itemProps}>
            <Paragraph size="lg" className="text-[var(--muted)] mb-10 max-w-xl">
              {description}
            </Paragraph>
          </motion.div>

          <motion.div 
            {...itemProps} 
            className={cn(
              'flex flex-col gap-6 mb-10 w-full max-w-md',
              !mapPlaceholder && 'mx-auto items-center sm:flex-row sm:justify-center sm:gap-12'
            )}
          >
            {email && (
              <div className={cn('flex items-center gap-4', !mapPlaceholder && 'flex-col sm:flex-row')}>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--surface-secondary)] text-heading shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className={cn('text-body font-medium text-heading', !mapPlaceholder && 'text-center sm:text-left')}>
                  {email}
                </div>
              </div>
            )}
            
            {phone && (
              <div className={cn('flex items-center gap-4', !mapPlaceholder && 'flex-col sm:flex-row')}>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--surface-secondary)] text-heading shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className={cn('text-body font-medium text-heading', !mapPlaceholder && 'text-center sm:text-left')}>
                  {phone}
                </div>
              </div>
            )}

            {address && mapPlaceholder && (
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--surface-secondary)] text-heading shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-body font-medium text-heading pt-3">
                  {address}
                </div>
              </div>
            )}
          </motion.div>

          {buttonLabel && buttonHref && (
            <motion.div {...itemProps}>
              <Button as="a" href={buttonHref} variant="primary" size="lg" arrow>
                {buttonLabel}
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Optional Media/Map Side */}
        {mapPlaceholder && (
          <div className="w-full h-[400px] rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--surface-secondary)] border border-border">
            {mapPlaceholder}
          </div>
        )}
      </div>
    </SectionContainer>
  )
}
