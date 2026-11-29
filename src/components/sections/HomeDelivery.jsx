import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Workflow, PanelsTopLeft, CodeXml, Rocket, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import ActionLabel from '@/components/ui/ActionLabel'
import RevealHeading from '@/components/ui/RevealHeading'
import { deliveryStages } from '@/data/homeEditorial'
import { getLeadership } from '@/data/team'

const founders = getLeadership()
const stageIcons = [Workflow, PanelsTopLeft, CodeXml, Rocket]

function DeliverySteps() {
  const list = useRef(null)
  const visible = useInView(list, { amount: 0.2 })
  return (
    <ol ref={list} className="journal-stages delivery-steps"
      aria-label="Project stages" data-playing={visible}>
      {deliveryStages.map(({ title, description }, index) => {
        const Icon = stageIcons[index]
        return (
          <li key={title} style={{ '--stage-order': index }}>
            <span className="delivery-marker" aria-hidden="true">
              <Icon size={19} strokeWidth={1.6} />
              <svg className="delivery-ring" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18.5" pathLength="1" />
              </svg>
              <span className="delivery-tick"><Check size={10} strokeWidth={3} /></span>
            </span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        )
      })}
    </ol>
  )
}

function Founders() {
  return (
    <>
      <ul className="delivery-founders" aria-label="Leadership team">
        {founders.map(({ id, name, role }) => (
          <li key={id}><strong>{name}</strong><span>{role}</span></li>
        ))}
      </ul>
      <Link className="home-text-link" to="/about#about-team"><ActionLabel sweep="outline">Meet the team</ActionLabel></Link>
    </>
  )
}

function DeliveryJournal() {
  const section = useRef(null)
  const inView = useInView(section, { once: true, amount: 0.16 })
  return (
    <section ref={section} id="delivery" tabIndex={-1} className="delivery-journal home-anchor"
      data-visible={inView} aria-labelledby="delivery-title">
      <div className="container-max">
        <div className="journal-spread">
          <div className="journal-photo">
            <img src="/images/editorial/delivery-workshop.jpg" loading="lazy" decoding="async"
              width="627" height="573" alt="Two colleagues sketch a project workflow on paper at a wooden table." />
          </div>
          <div className="journal-copy">
            <p className="home-label">Project delivery</p>
            <RevealHeading as="h2" id="delivery-title">How we build with you.</RevealHeading>
            <DeliverySteps />
          </div>
        </div>
        <div className="journal-team"><Founders /></div>
      </div>
    </section>
  )
}

export default function HomeDelivery() {
  return <DeliveryJournal />
}
