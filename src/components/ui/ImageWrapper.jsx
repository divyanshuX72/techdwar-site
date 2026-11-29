import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/utils/cn'
import {
  MOSAIC_DELAYS,
  imageRevealVariants,
  mosaicScaleVariants,
  mosaicTileVariants,
} from '@/animations/presets'

/**
 * ImageWrapper — Responsive image container with:
 * - Lazy loading
 * - Intrinsic dimensions & aspect ratio preservation
 * - Clip or subtle 6-tile mosaic entrance animation
 * - Immediate visibility fallback when reduced motion is active or JS fails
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
  srcSet,
  sizes,
  alt,
  width,
  height,
  aspect = 'auto',
  radius = 'lg',
  reveal = false,
  revealStyle = 'clip',
  mosaicDirection = 'diagonal',
  interactive = false,
  loading = 'lazy',
  fetchPriority,
  className,
  imgClassName,
  ...props
}) {
  const [hydrated, setHydrated] = useState(false)
  const [mosaicSettled, setMosaicSettled] = useState(false)

  useEffect(() => {
    setHydrated(true)
  }, [])

  const reduced = useReducedMotion()
  const useMosaic = reveal && revealStyle === 'mosaic' && hydrated && !reduced
  const useClip = reveal && revealStyle === 'clip' && !reduced

  const delays = MOSAIC_DELAYS[mosaicDirection] || MOSAIC_DELAYS.diagonal
  const lastTileIndex = delays.indexOf(Math.max(...delays))
  const tileOrigin = mosaicDirection === 'up' ? 'top' : 'bottom'

  const Wrapper = useClip ? motion.div : 'div'
  const wrapperProps = useClip
    ? {
        variants: imageRevealVariants,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.15 },
      }
    : {}

  const imgEl = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={cn('w-full h-full object-cover opacity-100', imgClassName)}
    />
  )

  return (
    <Wrapper
      className={cn(
        'overflow-hidden',
        interactive && 'editorial-photo',
        useMosaic && 'mosaic-stage',
        aspects[aspect],
        radii[radius],
        className
      )}
      {...wrapperProps}
      {...props}
    >
      {useMosaic ? (
        <motion.div
          className="mosaic-motion-wrap"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
        >
          <motion.div className="mosaic-photo-inner" variants={mosaicScaleVariants}>
            {imgEl}
          </motion.div>

          {!mosaicSettled && (
            <div className="mosaic-grid" aria-hidden="true">
              {delays.map((delay, index) => (
                <motion.span
                  key={index}
                  className="mosaic-tile"
                  style={{ transformOrigin: tileOrigin }}
                  variants={mosaicTileVariants}
                  custom={{ delay }}
                  onAnimationComplete={
                    index === lastTileIndex ? () => setMosaicSettled(true) : undefined
                  }
                />
              ))}
            </div>
          )}
        </motion.div>
      ) : (
        imgEl
      )}
    </Wrapper>
  )
}
