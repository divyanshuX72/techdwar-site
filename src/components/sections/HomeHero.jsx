import ActionLabel from '@/components/ui/ActionLabel'
import { getProductSummaries } from '@/data/products'
import { serviceNames } from '@/data/offeringNames'
import { Link } from 'react-router-dom'
import { NAV_CTA } from '@/constants/navigation'
import RevealHeading from '@/components/ui/RevealHeading'
import MonogramTurntable from './MonogramTurntable'
import { clientLogos } from '@/data/media'
import LogoCloud from './LogoCloud'
import '@/styles/home-hero.css'

const capabilities = [
  ['Services', Object.keys(serviceNames).length],
  ['Live products', getProductSummaries().filter(product => product.status === 'live').length],
  ['Featured clients', clientLogos.length],
]

export default function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="home-opening container-max">
      <div className="opening-copy">
        <RevealHeading id="hero-heading" className="opening-title"
          lines={['Fewer tabs.', <em key="app">One custom app.</em>]} />
        <p className="opening-summary">
          Custom software, websites and mobile apps built around your business.
        </p>
        <div className="opening-actions">
          <Link className="opening-contact" to={NAV_CTA.href} state={{ source: '/' }}>
            <ActionLabel sweep="solid">Book a Consultation</ActionLabel>
          </Link>
          <a className="opening-work-link" href="#featured-work"><ActionLabel sweep="outline">Explore Services &amp; Products</ActionLabel></a>
        </div>
      </div>
      <MonogramTurntable />
      <dl className="home-capability-counts" aria-label="TechDwar at a glance">
        {capabilities.map(([label, count]) => (
          <div key={label}><dt>{label}</dt><dd>{count}</dd></div>
        ))}
      </dl>
      <LogoCloud logos={clientLogos} />
    </section>
  )
}
