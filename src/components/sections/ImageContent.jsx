import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import ImageWrapper from '@/components/ui/ImageWrapper'
import Heading from '@/components/ui/Heading'
import Subheading from '@/components/ui/Subheading'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ImageContent — Side-by-side image and content section.
 *
 * @prop {'left'|'right'} imagePosition
 * @prop {string} imageSrc
 * @prop {string} imageAlt
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<string>} bullets — Optional bullet points
 * @prop {string} buttonLabel
 * @prop {string} buttonHref
 */
export default function ImageContent({
  imagePosition = 'left',
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  bullets = [],
  buttonLabel,
  buttonHref,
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
          imagePosition === 'right' && 'lg:grid-flow-col-dense'
        )}
      >
        {/* Media Side */}
        <div className={cn('w-full', imagePosition === 'right' && 'lg:col-start-2')}>
          <ImageWrapper
            src={imageSrc}
            alt={imageAlt || title}
            aspectRatio="square"
            className="rounded-[var(--radius-2xl)]"
            reveal={!prefersReducedMotion}
          />
        </div>

        {/* Content Side */}
        <motion.div
          className={cn('flex flex-col', imagePosition === 'right' && 'lg:col-start-1')}
          {...motionWrapperProps}
        >
          {eyebrow && (
            <motion.div {...itemProps} className="mb-4">
              <Subheading>{eyebrow}</Subheading>
            </motion.div>
          )}

          <motion.div {...itemProps}>
            <Heading level={2} size="h3" className="mb-6">
              {title}
            </Heading>
          </motion.div>

          <motion.div {...itemProps}>
            <Paragraph size="lg" className="text-[var(--muted)] mb-8">
              {description}
            </Paragraph>
          </motion.div>

          {bullets.length > 0 && (
            <motion.ul {...itemProps} className="flex flex-col gap-4 mb-10">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0" strokeWidth={1.5} />
                  <span className="text-body text-heading font-medium pt-0.5">
                    {bullet}
                  </span>
                </li>
              ))}
            </motion.ul>
          )}

          {buttonLabel && buttonHref && (
            <motion.div {...itemProps} className="mt-2">
              <Button as="a" href={buttonHref} variant="primary" arrow>
                {buttonLabel}
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </SectionContainer>
  )
}
