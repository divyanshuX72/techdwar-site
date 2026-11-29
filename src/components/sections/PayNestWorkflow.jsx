import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CalendarCheck, Calculator, FileSpreadsheet } from 'lucide-react'
import { storyListItem, storyListVariants } from '@/animations/presets'

const steps = [
  {
    number: '01',
    label: 'Review leave',
    icon: CalendarCheck,
    detail: 'Check employee leave and attendance entries for the pay period.',
  },
  {
    number: '02',
    label: 'Prepare payroll',
    icon: Calculator,
    detail: 'Calculate salary components, leave deductions, PF, ESI, TDS, and professional tax.',
  },
  {
    number: '03',
    label: 'Review the pay run',
    icon: FileSpreadsheet,
    detail: 'Inspect the monthly payroll register and export PDF salary slips.',
  },
]

/**
 * PayNestWorkflow — Compact interactive HTML workflow for PayNest Pro,
 * aligned directly inside the details column between description and demo CTA.
 */
export default function PayNestWorkflow({ animated = false }) {
  const [active, setActive] = useState(0)
  const group = useId()
  const reduced = useReducedMotion()
  const animate = animated && !reduced

  const List = animate ? motion.ol : 'ol'
  const Item = animate ? motion.li : 'li'

  return (
    <fieldset className="opening-workflow product-step-workflow paynest-workflow">
      <legend>Monthly payroll sequence</legend>
      <List
        className="paynest-step-list"
        {...(animate ? { variants: storyListVariants(0.18) } : {})}
      >
        {steps.map(({ number, label, icon: Icon, detail }, index) => (
          <Item
            key={label}
            className="paynest-step-item"
            {...(animate ? { variants: storyListItem } : {})}
          >
            <label className="paynest-step-label">
              <input
                type="radio"
                name={group}
                value={label}
                checked={active === index}
                onChange={() => setActive(index)}
              />
              <span className="paynest-step-card">
                <span className="paynest-step-head">
                  <span className="paynest-step-num" aria-hidden="true">{number}</span>
                  <span className="paynest-step-title">{label}</span>
                  <Icon className="paynest-step-icon" size={15} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="paynest-step-detail">{detail}</span>
              </span>
            </label>
          </Item>
        ))}
      </List>
    </fieldset>
  )
}
