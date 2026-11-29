import ActionLabel from '@/components/ui/ActionLabel'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import { cn } from '@/utils/cn'
import { storyFadeUp, storyListItem, storyListVariants } from '@/animations/presets'

/**
 * ServicePanel — Scroll-driven editorial service section:
 * 1. Service label + headline rise gently into view
 * 2. Photograph unveils via a 6-tile mosaic + restrained scale settle
 * 3. Short description + capability points stagger cleanly
 * 4. Action pill reveals last with edge-aware sweep intact
 */
export default function ServicePanel({ service, index = 0 }) {
  const reduced = useReducedMotion()
  const {
    anchorId,
    name,
    headline,
    headlineLines,
    copy,
    capabilities,
    action,
    image,
    layout,
    signature,
  } = service

  const mosaicDirection = index % 2 === 0 ? 'diagonal' : 'reverse'
  const viewProps = reduced
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.12 },
      }

  return (
    <motion.section
      id={anchorId}
      className={cn(
        'service-panel',
        `layout-${layout}`,
        signature && 'signature-panel'
      )}
      aria-labelledby={`${anchorId}-heading`}
      {...viewProps}
    >
      <header className="panel-header">
        <motion.p className="panel-service-name" variants={storyFadeUp(0)}>
          {name}
        </motion.p>
        <RevealHeading
          as="h2"
          id={`${anchorId}-heading`}
          className="panel-headline"
          lines={headlineLines ?? [headline]}
        />
      </header>

      <div className="panel-visual">
        {image && (
          <figure className="panel-figure">
            <ImageWrapper
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : undefined}
              interactive
              reveal
              revealStyle="mosaic"
              mosaicDirection={mosaicDirection}
              radius="md"
            />
            {image.caption && (
              <motion.figcaption className="panel-image-caption" variants={storyFadeUp(0.24)}>
                {image.caption}
              </motion.figcaption>
            )}
          </figure>
        )}
      </div>

      <div className="panel-details">
        <motion.p className="panel-copy" variants={storyFadeUp(0.16)}>
          {copy}
        </motion.p>

        <motion.ul
          className="panel-capabilities"
          aria-label={`${name} capabilities`}
          variants={storyListVariants(0.22)}
        >
          {capabilities.map((cap) => (
            <motion.li key={cap} className="panel-capability" variants={storyListItem}>
              {cap}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div className="panel-actions-row" variants={storyFadeUp(0.36)}>
          <Link
            to={`/contact?intent=consultation&service=${action.service}`}
            state={{ source: '/services' }}
            className="panel-action"
          >
            <ActionLabel sweep="solid">{action.label}</ActionLabel>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  )
}
