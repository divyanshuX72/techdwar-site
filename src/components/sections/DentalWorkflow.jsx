import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, ClipboardList, ReceiptText } from 'lucide-react'
import { storyFadeUp, storyListItem, storyListVariants } from '@/animations/presets'

const steps = [
  {
    label: 'Schedule',
    icon: CalendarDays,
    detail: 'Reception books the visit in the clinic calendar.',
  },
  {
    label: 'Treat',
    icon: ClipboardList,
    detail: 'The clinician records the treatment in the patient\u2019s chart.',
  },
  {
    label: 'Bill',
    icon: ReceiptText,
    detail: 'The front desk prepares an invoice for the completed treatment.',
  },
]

/**
 * DentalWorkflow — Keyboard- and touch-accessible 3-step workflow control
 * shared between Home and DentalOne on /products.
 */
export default function DentalWorkflow({ animated = false }) {
  const [active, setActive] = useState(0)
  const group = useId()
  const reduced = useReducedMotion()
  const animateSteps = animated && !reduced

  const StepsWrapper = animateSteps ? motion.div : 'div'
  const StepLabel = animateSteps ? motion.label : 'label'
  const CaptionWrap = animateSteps ? motion.div : 'div'

  return (
    <fieldset className="opening-workflow product-step-workflow">
      <legend>Clinic workflow</legend>
      <StepsWrapper
        className="workflow-steps"
        style={{ '--step-progress': active / (steps.length - 1) }}
        {...(animateSteps ? { variants: storyListVariants(0.18) } : {})}
      >
        {steps.map(({ label, icon: Icon }, index) => (
          <StepLabel
            className="workflow-step"
            key={label}
            {...(animateSteps ? { variants: storyListItem } : {})}
          >
            <input
              type="radio"
              name={group}
              value={label}
              checked={active === index}
              onChange={() => setActive(index)}
            />
            <span className="workflow-symbol">
              <Icon size={19} strokeWidth={1.65} aria-hidden="true" />
            </span>
            <span>{label}</span>
          </StepLabel>
        ))}
      </StepsWrapper>
      <CaptionWrap
        className="workflow-caption"
        aria-live="polite"
        aria-atomic="true"
        {...(animateSteps ? { variants: storyFadeUp(0.32) } : {})}
      >
        {steps.map(({ label, detail }, index) => (
          <p key={label} aria-hidden={index !== active} data-active={index === active}>
            {detail}
          </p>
        ))}
      </CaptionWrap>
    </fieldset>
  )
}
