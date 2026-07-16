import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Hero — Page hero section with multiple variants.
 *
 * @prop {'default'|'split'|'minimal'|'overlay'} variant
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{label: string, href: string, variant?: string}>} actions
 * @prop {React.ReactNode} media — Image, Video, or Spline 3D component
 * @prop {boolean} fullHeight
 */
export default function Hero({
  variant = 'default',
  title,
  description,
  actions = [],
  media,
  fullHeight = false,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  const motionWrapperProps = prefersReducedMotion ? {} : {
    variants: staggerContainer(0.1),
    initial: 'hidden',
    animate: 'visible'
  }

  const itemProps = prefersReducedMotion ? {} : { variants: fadeUp }

  const renderContent = () => (
    <motion.div
      className={cn(
        'flex flex-col z-10 relative',
        variant === 'default' && 'items-center text-center max-w-4xl mx-auto',
        variant === 'minimal' && 'items-center text-center max-w-3xl mx-auto',
        variant === 'overlay' && 'items-center text-center max-w-4xl mx-auto text-white',
        variant === 'split' && 'max-w-2xl'
      )}
      {...motionWrapperProps}
    >
      <motion.div {...itemProps}>
        <Heading
          level={1}
          size={variant === 'minimal' ? 'h1' : 'display'}
          className={cn('mb-6', variant === 'overlay' && 'text-white')}
        >
          {title}
        </Heading>
      </motion.div>

      {description && (
        <motion.div {...itemProps}>
          <Paragraph
            size="lg"
            className={cn(
              'mb-10 max-w-2xl',
              variant === 'overlay' ? 'text-white/80' : 'text-[var(--muted)]',
              (variant === 'default' || variant === 'minimal' || variant === 'overlay') && 'mx-auto'
            )}
          >
            {description}
          </Paragraph>
        </motion.div>
      )}

      {actions.length > 0 && (
        <motion.div
          {...itemProps}
          className={cn(
            'flex flex-wrap items-center gap-4',
            (variant === 'default' || variant === 'minimal' || variant === 'overlay') && 'justify-center'
          )}
        >
          {actions.map((action, i) => (
            <Button
              key={i}
              variant={action.variant || 'primary'}
              size="lg"
              as="a"
              href={action.href}
              arrow={action.variant === 'primary'}
              magnetic={!prefersReducedMotion}
            >
              {action.label}
            </Button>
          ))}
        </motion.div>
      )}
    </motion.div>
  )

  if (variant === 'split') {
    return (
      <SectionContainer
        className={cn(fullHeight && 'min-h-[90vh] flex items-center', className)}
        {...props}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {renderContent()}
          <motion.div
            className="w-full relative h-[40vh] lg:h-[60vh] rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--surface-secondary)]"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            {media}
          </motion.div>
        </div>
      </SectionContainer>
    )
  }

  if (variant === 'overlay') {
    return (
      <div className={cn('relative w-full overflow-hidden', fullHeight ? 'h-screen' : 'py-32 lg:py-48', className)} {...props}>
        <div className="absolute inset-0 z-0 bg-black">
          <div className="absolute inset-0 opacity-60 mix-blend-multiply">
            {media}
          </div>
        </div>
        <div className="container-max relative z-10 h-full flex flex-col justify-center">
          {renderContent()}
        </div>
      </div>
    )
  }

  return (
    <SectionContainer
      className={cn(fullHeight && 'min-h-[80vh] flex items-center', className)}
      {...props}
    >
      {renderContent()}
    </SectionContainer>
  )
}
