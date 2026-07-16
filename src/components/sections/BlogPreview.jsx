import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'
import SectionHeader from '@/components/ui/SectionHeader'
import ImageWrapper from '@/components/ui/ImageWrapper'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import SectionState from './SectionState'
import { fadeUp, staggerContainer } from '@/animations/presets'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * BlogPreview — Latest articles grid.
 *
 * @prop {string} eyebrow
 * @prop {string} title
 * @prop {string} description
 * @prop {Array<{title: string, excerpt: string, category: string, date: string, image: string, href: string}>} articles
 * @prop {string} buttonLabel
 * @prop {string} buttonHref
 */
export default function BlogPreview({
  eyebrow,
  title,
  description,
  articles = [],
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
        isEmpty={articles.length === 0}
        onRetry={onRetry}
        emptyTitle="No Articles Found"
        emptyDescription="We haven't published any articles recently."
      >
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          {...motionWrapperProps}
        >
          {articles.map((article, i) => (
            <motion.article
              key={i}
              variants={prefersReducedMotion ? {} : fadeUp}
              className="group flex flex-col"
            >
              <Link to={article.href} className="block overflow-hidden rounded-[var(--radius-xl)] mb-6 relative">
                <ImageWrapper
                  src={article.image}
                  alt={article.title}
                  aspectRatio="video"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  reveal={!prefersReducedMotion}
                />
                <div className="absolute top-4 left-4 z-10">
                  <Badge variant="surface" className="shadow-sm">
                    {article.category}
                  </Badge>
                </div>
              </Link>
              
              <div className="flex items-center gap-2 text-body-sm text-[var(--muted)] mb-3">
                <Calendar className="w-4 h-4" />
                <time dateTime={article.date}>{article.date}</time>
              </div>
              
              <h3 className="text-h5 font-heading font-semibold text-heading mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                <Link to={article.href}>
                  {article.title}
                </Link>
              </h3>
              
              <p className="text-body text-[var(--muted)] mb-6 line-clamp-3 flex-grow">
                {article.excerpt}
              </p>
              
              <Link
                to={article.href}
                className="inline-flex items-center text-body-sm font-semibold text-heading group-hover:text-accent transition-colors mt-auto w-fit"
              >
                Read article
                <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </SectionState>
    </SectionContainer>
  )
}
