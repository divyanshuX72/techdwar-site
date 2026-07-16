import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import SectionState from './SectionState'
import { fadeUp } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * TechnologyStack — Showcase of tools/technologies with category filtering.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{name: string, category: string, icon: ReactNode}>} technologies
 */
export default function TechnologyStack({
  eyebrow,
  title,
  description,
  technologies = [],
  loading = false,
  error = null,
  onRetry,
  className,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', ...new Set(technologies.map(t => t.category))]
  
  const filteredTech = activeCategory === 'All' 
    ? technologies 
    : technologies.filter(t => t.category === activeCategory)

  return (
    <SectionContainer className={className} {...props}>
      {(title || eyebrow || description) && (
        <SectionHeader
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      )}

      <SectionState
        loading={loading}
        error={error}
        isEmpty={technologies.length === 0}
        onRetry={onRetry}
        emptyTitle="No Technologies Available"
        emptyDescription="We are currently updating our technology stack."
      >
        <div className="flex flex-col items-center">
          {/* Category Filters */}
          {categories.length > 2 && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-200',
                    activeCategory === category
                      ? 'bg-primary text-[var(--surface)]'
                      : 'bg-[var(--surface-secondary)] text-[var(--muted)] hover:text-heading hover:bg-border/50'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Tech Grid */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full"
            layout={!prefersReducedMotion}
          >
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech) => (
                <motion.div
                  key={tech.name}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'flex flex-col items-center justify-center p-6 text-center',
                    'bg-[var(--surface)] border border-border rounded-[var(--radius-xl)]',
                    'hover:border-accent/50 hover:shadow-sm transition-all duration-300'
                  )}
                >
                  <div className="text-[var(--muted)] hover:text-heading transition-colors mb-3">
                    {tech.icon}
                  </div>
                  <div className="text-body-sm font-medium text-heading">
                    {tech.name}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </SectionState>
    </SectionContainer>
  )
}
