import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { useColorRevealItem } from '@/hooks/useTouchColorReveal'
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
  touchColorReveal = false,
  interactiveLabel,
  loading = 'lazy',
  fetchPriority,
  className,
  imgClassName,
  ...props
}) {
  const [hydrated, setHydrated] = useState(false)
  const [mosaicSettled, setMosaicSettled] = useState(false)
  const [insideInteractiveParent, setInsideInteractiveParent] = useState(false)
  const wrapperRef = useRef(null)
  const generatedId = useId()

  useEffect(() => {
    setHydrated(true)
  }, [])

  useLayoutEffect(() => {
    setInsideInteractiveParent(Boolean(wrapperRef.current?.closest('a, button')))
  }, [])

  const reduced = useReducedMotion()
  const useMosaic = reveal && revealStyle === 'mosaic' && hydrated && !reduced
  const useClip = reveal && revealStyle === 'clip' && !reduced
  const canToggle = interactive && touchColorReveal && !insideInteractiveParent
  const { isActive, isReset, interactionProps } = useColorRevealItem(generatedId, {
    enabled: canToggle,
  })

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
      draggable={canToggle ? false : undefined}
      className={cn('w-full h-full object-cover opacity-100', imgClassName)}
    />
  )

  const a11yProps = canToggle
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-pressed': isActive,
        'aria-label': interactiveLabel || (alt ? `${alt}, toggle colour` : 'Photograph, toggle colour'),
        'data-color-active': isActive ? 'true' : undefined,
        'data-color-reset': isReset ? 'true' : undefined,
      }
    : {}

  return (
    <Wrapper
      ref={wrapperRef}
      className={cn(
        'overflow-hidden',
        interactive && 'editorial-photo',
        useMosaic && 'mosaic-stage',
        aspects[aspect],
        radii[radius],
        className
      )}
      {...wrapperProps}
      {...a11yProps}
      {...interactionProps}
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
