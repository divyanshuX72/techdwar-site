import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Subheading from '@/components/ui/Subheading'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * ContentBlock — Long-form content section.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {React.ReactNode} children — Rich text content (paragraphs, lists)
 * @prop {string} buttonLabel
 * @prop {string} buttonHref
 * @prop {boolean} narrow — Use narrow container for readability (default: true)
 */
export default function ContentBlock({
  eyebrow,
  title,
  children,
  buttonLabel,
  buttonHref,
  narrow = true,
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
      <motion.div
        className={cn(
          'flex flex-col mx-auto',
          narrow ? 'max-w-3xl' : 'max-w-4xl'
        )}
        {...motionWrapperProps}
      >
        {eyebrow && (
          <motion.div {...itemProps} className="mb-4">
            <Subheading>{eyebrow}</Subheading>
          </motion.div>
        )}

        {title && (
          <motion.div {...itemProps}>
            <Heading level={2} size="h2" className="mb-8">
              {title}
            </Heading>
          </motion.div>
        )}

        <motion.div
          {...itemProps}
          className="prose prose-lg dark:prose-invert prose-p:text-body prose-headings:text-heading max-w-none mb-10"
        >
          {children}
        </motion.div>

        {buttonLabel && buttonHref && (
          <motion.div {...itemProps} className="mt-4">
            <Button as="a" href={buttonHref} variant="outline" size="md">
              {buttonLabel}
            </Button>
          </motion.div>
        )}
      </motion.div>
    </SectionContainer>
  )
}
