import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { imageRevealVariants } from '@/animations/presets'

/**
 * ImageWrapper — Responsive image container with:
 * - Lazy loading
 * - Aspect ratio preservation
 * - Optional reveal animation
 * - Rounded corners from design system
 *
 * @prop {string} src — Image source URL
 * @prop {string} alt — Alt text (required)
 * @prop {'auto'|'square'|'video'|'portrait'|'wide'} aspect — Aspect ratio
 * @prop {'sm'|'md'|'lg'|'xl'|'2xl'|'full'} radius — Border radius
 * @prop {boolean} reveal — Enable entrance reveal animation
 * @prop {string} className — Additional wrapper classes
 */

const aspects = {
  auto: '',
  square: 'aspect-square',
  video: 'aspect-video',
  portrait: 'aspect-[3/4]',
  wide: 'aspect-[2/1]',
}

const radii = {
  sm: 'rounded-[var(--radius-sm)]',
  md: 'rounded-[var(--radius-md)]',
  lg: 'rounded-[var(--radius-lg)]',
  xl: 'rounded-[var(--radius-xl)]',
  '2xl': 'rounded-[var(--radius-2xl)]',
  full: 'rounded-full',
}

export default function ImageWrapper({
  src,
  alt,
  aspect = 'auto',
  radius = 'lg',
  reveal = false,
  className,
  imgClassName,
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false)

  const Wrapper = reveal ? motion.div : 'div'
  const wrapperProps = reveal
    ? {
        variants: imageRevealVariants,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, margin: '-80px' },
      }
    : {}

  return (
    <Wrapper
      className={cn(
        'overflow-hidden',
        aspects[aspect],
        radii[radius],
        className
      )}
      {...wrapperProps}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={cn(
          'w-full h-full object-cover',
          'transition-opacity duration-500',
          isLoaded ? 'opacity-100' : 'opacity-0',
          imgClassName
        )}
      />
    </Wrapper>
  )
}
