import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'

/**
 * CTABlock — Full-width call-to-action section.
 *
 * @prop {string} title — CTA heading
 * @prop {string} description — Supporting text
 * @prop {string} buttonText — Button label
 * @prop {string} buttonHref — Button link
 * @prop {Function} onButtonClick — Button click handler
 * @prop {'default'|'accent'|'dark'} variant — Visual style
 */

const variantStyles = {
  default: 'bg-bg-secondary',
  accent: 'bg-accent',
  dark: 'bg-primary dark:bg-surface-secondary',
}

const textColors = {
  default: {},
  accent: { heading: 'text-white', body: 'text-white/80' },
  dark: { heading: 'text-white', body: 'text-white/70' },
}

export default function CTABlock({
  title,
  description,
  buttonText = 'Get Started',
  buttonHref,
  onButtonClick,
  variant = 'default',
  className,
  ...props
}) {
  const colors = textColors[variant]

  return (
    <SectionContainer
      className={cn(variantStyles[variant], className)}
      {...props}
    >
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="text-center max-w-2xl mx-auto"
      >
        {title && (
          <motion.div variants={fadeUp}>
            <Heading
              level={2}
              size="h2"
              className={cn('mb-5', colors.heading)}
            >
              {title}
            </Heading>
          </motion.div>
        )}

        {description && (
          <motion.div variants={fadeUp}>
            <Paragraph
              size="lg"
              className={cn('mb-10', colors.body)}
            >
              {description}
            </Paragraph>
          </motion.div>
        )}

        <motion.div variants={fadeUp}>
          <Button
            variant={variant === 'default' ? 'primary' : 'secondary'}
            size="lg"
            arrow
            magnetic
            onClick={onButtonClick}
            {...(buttonHref ? { as: 'a', href: buttonHref } : {})}
          >
            {buttonText}
          </Button>
        </motion.div>
      </motion.div>
    </SectionContainer>
  )
}
