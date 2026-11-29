import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NAV_CTA } from '@/constants/navigation'
import RevealHeading from '@/components/ui/RevealHeading'
import { serviceNames } from '@/data/offeringNames'
import '@/styles/home-services.css'

const offerings = [
  ['enterprise-software', 'Replace scattered spreadsheets with one tool for your team’s day-to-day operations.'],
  ['web-applications', 'Give customers or staff one place to book, submit requests or manage their accounts.'],
  ['mobile-development', 'Let field teams collect information and update jobs from their phones.'],
  ['business-automation', 'Connect the tools you already use so your team can stop entering the same data twice.'],
  ['cloud-solutions', 'Move applications to the cloud or improve how your team deploys and runs them.'],
  ['digital-transformation', 'Plan which manual processes to move online and what to tackle first.'],
]

export default function HomeServices() {
  return (
    <section id="home-services" tabIndex={-1} className="home-services container-max home-anchor" aria-labelledby="home-services-title">
      <div className="home-services-intro">
        <RevealHeading as="h2" id="home-services-title">What we build</RevealHeading>
        <p>Which part of your working day needs better software? Choose a service to discuss it with us.</p>
      </div>
      <ul className="home-services-list">
        {offerings.map(([slug, description]) => (
          <li key={slug}>
            <Link to={`${NAV_CTA.href}&service=${slug}`} state={{ source: '/' }}>
              <div><h3>{serviceNames[slug]}</h3><p>{description}</p></div>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
