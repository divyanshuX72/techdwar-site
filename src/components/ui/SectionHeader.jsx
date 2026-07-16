import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import Heading from './Heading'
import Subheading from './Subheading'
import Paragraph from './Paragraph'
import { fadeUp, staggerContainer } from '@/animations/presets'

/**
 * SectionHeader — Compound component for section introductions.
 *
 * Stacks: Subheading (eyebrow) → Heading → Paragraph (description)
 * with design system spacing and optional animation.
 *
 * @prop {'left'|'center'} align
 * @prop {string} eyebrow — Overline text
 * @prop {string} title — Main heading text
 * @prop {string} description — Supporting paragraph
 * @prop {1|2|3|4} headingLevel — Semantic heading level
 * @prop {'h1'|'h2'|'h3'|'h4'} headingSize — Visual heading size
 * @prop {boolean} animate — Staggered entrance animation
 */
export default function SectionHeader({
  align = 'left',
  eyebrow,
  title,
  description,
  headingLevel = 2,
  headingSize,
  animate = true,
  className,
  maxWidth = '42rem',
  ...props
}) {
  const Wrapper = animate ? motion.div : 'div'
  const Item = animate ? motion.div : 'div'

  const wrapperProps = animate
    ? {
        variants: staggerContainer(0.1),
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, margin: '-80px' },
      }
    : {}

  const itemProps = animate ? { variants: fadeUp } : {}

  return (
    <Wrapper
      className={cn(
        'flex flex-col',
        align === 'center' && 'items-center text-center',
        'mb-16 lg:mb-20',
        className
      )}
      {...wrapperProps}
      {...props}
    >
      {eyebrow && (
        <Item {...itemProps} className="mb-4">
          <Subheading>{eyebrow}</Subheading>
        </Item>
      )}

      {title && (
        <Item {...itemProps}>
          <Heading
            level={headingLevel}
            size={headingSize}
            className={cn(
              'mb-5',
              align === 'center' && 'mx-auto',
            )}
            style={{ maxWidth }}
          >
            {title}
          </Heading>
        </Item>
      )}

      {description && (
        <Item {...itemProps}>
          <Paragraph
            size="lg"
            className={cn(
              align === 'center' && 'mx-auto',
            )}
            style={{ maxWidth }}
          >
            {description}
          </Paragraph>
        </Item>
      )}
    </Wrapper>
  )
}
