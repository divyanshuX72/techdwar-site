import { useId, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import { collapseVariants } from '@/animations/presets'

/**
 * FAQAccordion — Expandable FAQ section.
 *
 * @prop {Array<{question: string, answer: string}>} items — FAQ data
 * @prop {boolean} allowMultiple — Allow multiple items open (default: false)
 */
export default function FAQAccordion({
  items = [],
  allowMultiple = false,
  className,
  ...props
}) {
  const [openItems, setOpenItems] = useState(new Set())
  const group = useId()
  const reduced = useReducedMotion()

  const toggle = (index) => {
    setOpenItems((prev) => {
      const next = new Set(allowMultiple ? prev : [])
      if (prev.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <div className={cn('divide-y divide-border', className)} {...props}>
      {items.map((item, index) => {
        const isOpen = openItems.has(index)

        return (
          <div key={index} className="py-6">
            <button
              type="button"
              onClick={() => toggle(index)}
              className={cn(
                'flex items-center justify-between w-full text-left',
                'group cursor-pointer'
              )}
              aria-expanded={isOpen}
              aria-controls={isOpen ? `${group}-${index}` : undefined}
            >
              <span
                className={cn(
                  'text-h5 font-heading font-medium pr-8',
                  'transition-colors duration-200',
                  isOpen ? 'text-heading' : 'text-body group-hover:text-heading'
                )}
              >
                {item.question}
              </span>

              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                className="shrink-0 text-[var(--muted)]"
              >
                <ChevronDown className="h-5 w-5" strokeWidth={1.5} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${group}-${index}`}
                  variants={reduced ? {} : collapseVariants}
                  initial={reduced ? false : 'collapsed'}
                  animate="expanded"
                  exit="collapsed"
                  className="overflow-hidden"
                >
                  <p className="text-body text-body pt-4 pr-12 max-w-3xl leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
