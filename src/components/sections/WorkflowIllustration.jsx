import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

const steps = [
  {
    number: '01',
    title: 'Request received',
    description: 'A submitted form or incoming job enters one shared queue.',
  },
  {
    number: '02',
    title: 'Sent for approval',
    description: 'Routed automatically to the right reviewer with context attached.',
  },
  {
    number: '03',
    title: 'Team notified',
    description: 'Everyone involved sees the decision and the next step.',
  },
]

/**
 * WorkflowIllustration — Accessible HTML workflow illustration for
 * Business Automation. Steps reveal once in sequence on entry and remain
 * immediately readable when prefers-reduced-motion is enabled.
 */
export default function WorkflowIllustration() {
  const reduced = useReducedMotion()
  const [ref, isInView] = useInView({ threshold: 0.25 })
  const [revealedCount, setRevealedCount] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? steps.length
      : 0
  )
  const hasStarted = useRef(false)

  useEffect(() => {
    if (reduced) {
      setRevealedCount(steps.length)
      return
    }
    if (!isInView || hasStarted.current) return
    hasStarted.current = true
    setRevealedCount(1)
    let count = 1
    const timer = window.setInterval(() => {
      count += 1
      setRevealedCount(count)
      if (count >= steps.length) window.clearInterval(timer)
    }, 340)
    return () => window.clearInterval(timer)
  }, [isInView, reduced])

  return (
    <div ref={ref} className="workflow-illustration" aria-label="Business automation sequence">
      <p className="workflow-eyebrow">Automated sequence</p>
      <ol className="workflow-list">
        {steps.map((step, index) => {
          const revealed = Boolean(reduced) || index < revealedCount
          return (
            <li
              key={step.number}
              className={`automation-workflow-step${revealed ? ' is-revealed' : ''}`}
            >
              <span className="automation-step-indicator" aria-hidden="true">
                {step.number}
              </span>
              <div className="automation-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
