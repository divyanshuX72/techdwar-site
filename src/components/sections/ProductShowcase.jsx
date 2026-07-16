import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import ImageWrapper from '@/components/ui/ImageWrapper'
import Heading from '@/components/ui/Heading'
import Badge from '@/components/ui/Badge'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ProductShowcase — High-impact product highlight section.
 *
 * @prop {string} badge — Optional badge text (e.g., "New Release")
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<string>} features
 * @prop {string} imageSrc
 * @prop {string} imageAlt
 * @prop {string} buttonLabel
 * @prop {string} buttonHref
 * @prop {boolean} imageRight — Default false
 */
export default function ProductShowcase({
  badge,
  title,
  description,
  features = [],
  imageSrc,
  imageAlt,
  buttonLabel,
  buttonHref,
  imageRight = false,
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
      <div
        className={cn(
          'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center',
          imageRight && 'lg:grid-flow-col-dense'
        )}
      >
        {/* Content Side */}
        <motion.div
          className={cn('flex flex-col', imageRight && 'lg:col-start-1')}
          {...motionWrapperProps}
        >
          {badge && (
            <motion.div {...itemProps} className="mb-6">
              <Badge variant="accent">{badge}</Badge>
            </motion.div>
          )}

          <motion.div {...itemProps}>
            <Heading level={2} size="display" className="mb-6 leading-tight">
              {title}
            </Heading>
          </motion.div>

          <motion.div {...itemProps}>
            <Paragraph size="lg" className="text-[var(--muted)] mb-8">
              {description}
            </Paragraph>
          </motion.div>

          {features.length > 0 && (
            <motion.div {...itemProps} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="text-body-sm font-medium text-heading">
                    {feature}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {buttonLabel && buttonHref && (
            <motion.div {...itemProps} className="mt-2 flex gap-4">
              <Button as="a" href={buttonHref} variant="primary" size="lg" arrow>
                {buttonLabel}
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Media Side */}
        <div className={cn('w-full', imageRight && 'lg:col-start-2')}>
          <div className="relative rounded-[var(--radius-3xl)] overflow-hidden border border-border/50 shadow-2xl bg-[var(--surface-secondary)]">
            <ImageWrapper
              src={imageSrc}
              alt={imageAlt || title}
              aspectRatio="video"
              className="w-full object-cover"
              reveal={!prefersReducedMotion}
            />
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
