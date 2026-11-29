import ActionLabel from '@/components/ui/ActionLabel'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RevealHeading from '@/components/ui/RevealHeading'
import { NAV_CTA } from '@/constants/navigation'

export default function EnterpriseCTA() {
  const [service, setService] = useState('')
  const href = service ? NAV_CTA.href + '&service=' + service : NAV_CTA.href
  return (
    <section className="home-consult container-max home-section" aria-labelledby="cta-heading">
      <div className="home-consult-inner">
        <div className="home-consult-copy">
          <RevealHeading as="h2" id="cta-heading">Have a project in mind?</RevealHeading>
          <p>Let’s build something that works.</p>
        </div>
        <div className="home-consult-actions">
          <label htmlFor="home-project-type">Project type</label>
          <select id="home-project-type" value={service} onChange={event => setService(event.target.value)}>
            <option value="">Discuss an idea</option>
            <option value="enterprise-software">Custom software</option>
            <option value="web-applications">Website</option>
            <option value="mobile-development">Mobile app</option>
            <option value="business-automation">Workflow automation</option>
            <option value="digital-marketing">Digital marketing</option>
          </select>
          <Link className="opening-contact" to={href} state={{ source: '/' }}><ActionLabel sweep="solid">{NAV_CTA.label}</ActionLabel></Link>
        </div>
      </div>
    </section>
  )
}
