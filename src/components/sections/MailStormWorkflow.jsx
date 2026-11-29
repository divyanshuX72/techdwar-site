import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Send, Users, CheckCircle2 } from 'lucide-react'
import { storyFadeUp, storyListItem, storyListVariants } from '@/animations/presets'

const stages = [
  {
    key: 'Audience',
    icon: Users,
    heading: 'Step 01 · Select an audience',
    rows: [
      { label: 'Import contacts', value: 'Bring recipient lists in from CSV or Excel files' },
      { label: 'Group audience', value: 'Organise contacts into targeted campaign groups' },
    ],
  },
  {
    key: 'Campaign',
    icon: Send,
    heading: 'Step 02 · Schedule a campaign',
    rows: [
      { label: 'Personalize template', value: 'Customise email templates with recipient fields' },
      { label: 'Schedule send', value: 'Choose when the campaign goes out to the group' },
    ],
  },
  {
    key: 'Delivery',
    icon: CheckCircle2,
    heading: 'Step 03 · Review delivery',
    rows: [
      { label: 'Recipient statuses', value: 'Queued · Sent · Delivered · Bounced' },
      { label: 'Campaign check', value: 'Inspect delivery and bounce status across recipients' },
    ],
  },
]

/**
 * MailStormWorkflow — Compact interactive HTML workflow for MailStorm.
 * Integrates cleanly inside the product details column with height-locked
 * grid stacking so switching steps never shifts action buttons below.
 */
export default function MailStormWorkflow({ animated = false }) {
  const [active, setActive] = useState(0)
  const group = useId()
  const reduced = useReducedMotion()
  const animate = animated && !reduced

  const TabRow = animate ? motion.div : 'div'
  const Tab = animate ? motion.label : 'label'
  const Stage = animate ? motion.div : 'div'
  const Note = animate ? motion.p : 'p'

  return (
    <fieldset className="opening-workflow product-step-workflow mailstorm-workflow">
      <legend>Campaign workflow</legend>
      <TabRow
        className="mailstorm-tab-row"
        {...(animate ? { variants: storyListVariants(0.18) } : {})}
      >
        {stages.map(({ key, icon: Icon }, index) => (
          <Tab
            key={key}
            className="mailstorm-tab"
            {...(animate ? { variants: storyListItem } : {})}
          >
            <input
              type="radio"
              name={group}
              value={key}
              checked={active === index}
              onChange={() => setActive(index)}
            />
            <span>
              <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
              {key}
            </span>
          </Tab>
        ))}
      </TabRow>

      <Stage
        className="mailstorm-stage"
        aria-live="polite"
        aria-atomic="true"
        {...(animate ? { variants: storyFadeUp(0.28) } : {})}
      >
        {stages.map((stage, index) => (
          <div
            key={stage.key}
            className="mailstorm-panel"
            aria-hidden={index !== active}
            data-active={index === active}
          >
            <p className="mailstorm-step-label">{stage.heading}</p>
            <dl className="mailstorm-rows">
              {stage.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </Stage>

      <Note className="workflow-example-note" {...(animate ? { variants: storyFadeUp(0.32) } : {})}>
        Example workflow
      </Note>
    </fieldset>
  )
}
