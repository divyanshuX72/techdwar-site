import { motion } from 'framer-motion'
import { Linkedin, Twitter } from 'lucide-react'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import ImageWrapper from '@/components/ui/ImageWrapper'
import Button from '@/components/ui/Button'
import SectionState from './SectionState'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * TeamPreview — Grid of team members.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{name: string, role: string, image: string, linkedin?: string, twitter?: string}>} members
 * @prop {string} buttonLabel
 * @prop {string} buttonHref
 */
export default function TeamPreview({
  eyebrow,
  title,
  description,
  members = [],
  buttonLabel,
  buttonHref,
  loading = false,
  error = null,
  onRetry,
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

  return (
    <SectionContainer className={className} {...props}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        {(title || eyebrow || description) && (
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-0 flex-1 max-w-2xl"
          />
        )}
        
        {buttonLabel && buttonHref && (
          <div className="shrink-0 pb-2">
            <Button as="a" href={buttonHref} variant="outline" arrow>
              {buttonLabel}
            </Button>
          </div>
        )}
      </div>

      <SectionState
        loading={loading}
        error={error}
        isEmpty={members.length === 0}
        onRetry={onRetry}
        emptyTitle="Team Data Unavailable"
        emptyDescription="We are currently updating our team profiles."
      >
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          {...motionWrapperProps}
        >
          {members.map((member, i) => (
            <motion.div
              key={i}
              variants={prefersReducedMotion ? {} : fadeUp}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-[var(--surface-secondary)] transition-transform duration-300 group-hover:scale-105">
                <ImageWrapper
                  src={member.image}
                  alt={member.name}
                  aspectRatio="square"
                  reveal={!prefersReducedMotion}
                />
              </div>
              
              <h3 className="text-h6 font-heading font-semibold text-heading mb-1">
                {member.name}
              </h3>
              
              <p className="text-body-sm text-[var(--muted)] mb-4">
                {member.role}
              </p>
              
              {(member.linkedin || member.twitter) && (
                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-heading transition-colors" aria-label={`${member.name} LinkedIn`}>
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member.twitter && (
                    <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-heading transition-colors" aria-label={`${member.name} Twitter`}>
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </SectionState>
    </SectionContainer>
  )
}
