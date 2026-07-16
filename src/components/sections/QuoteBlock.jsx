import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import ImageWrapper from '@/components/ui/ImageWrapper'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp } from '@/animations/presets'

/**
 * QuoteBlock — Full-width editorial quote block.
 *
 * @prop {string} quote
 * @prop {string} authorName
 * @prop {string} authorRole
 * @prop {string} authorAvatar — Optional image URL
 * @prop {string} company
 */
export default function QuoteBlock({
  quote,
  authorName,
  authorRole,
  authorAvatar,
  company,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionContainer className={className} {...props}>
      <motion.div
        className="max-w-4xl mx-auto flex flex-col items-center text-center"
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? false : 'visible'}
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUp}
      >
        <Quote className="w-12 h-12 text-accent/30 mb-8" />
        
        <blockquote className="text-h4 md:text-h3 font-heading font-medium leading-tight text-heading mb-10">
          &ldquo;{quote}&rdquo;
        </blockquote>

        <div className="flex flex-col items-center">
          {authorAvatar && (
            <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-border">
              <ImageWrapper
                src={authorAvatar}
                alt={authorName}
                aspectRatio="square"
                reveal={false}
              />
            </div>
          )}
          <div className="text-body font-semibold text-heading">
            {authorName}
          </div>
          <div className="text-body-sm text-[var(--muted)]">
            {authorRole}{company ? `, ${company}` : ''}
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  )
}
