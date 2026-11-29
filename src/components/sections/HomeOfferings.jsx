import ActionLabel from '@/components/ui/ActionLabel'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import { getProductSummaries } from '@/data/products'
import { serviceNames } from '@/data/offeringNames'

const services = Object.entries(serviceNames).map(([slug, name]) => ({
  slug, name,
}))
const products = getProductSummaries()
const statusLabels = { live: 'Live', beta: 'Beta', 'coming-soon': 'Coming soon' }

export default function HomeOfferings() {
  const [category, setCategory] = useState('services')
  const entries = category === 'services' ? services : products
  return (
    <section id="featured-work" className="container-max home-section home-offerings home-anchor" aria-labelledby="offerings-title">
      <div className="home-offering-grid">
        <div className="offering-cover">
          <ImageWrapper src="/images/editorial/home-offerings.webp" alt="Laptop and smartphone on a dark studio desk"
            className="home-offering-image" interactive reveal />
          <RevealHeading as="h2" id="offerings-title" lines={['What we can', 'build for you.']} />
        </div>
        <div>
          <fieldset className="offering-switch">
            <legend className="sr-only">Explore our offerings</legend>
            {['services', 'products'].map(value => (
              <label key={value}>
                <input type="radio" name="offering-category" value={value} checked={category === value}
                  onChange={() => setCategory(value)} />
                <span>{value === 'services' ? 'Services' : 'Products'}</span>
              </label>
            ))}
          </fieldset>
          <ul key={category} className="offering-list">
            {entries.map(({ slug, name, status }) => (
              <li key={slug}>
                <Link to={'/' + category + '#' + slug}>
                  {name}{status && <small>{statusLabels[status]}</small>}<ActionLabel>View details</ActionLabel>
                </Link>
              </li>
            ))}
          </ul>
          <div className="offering-actions">
            <Link to="/services"><ActionLabel sweep="solid">View all services</ActionLabel></Link>
            <Link to="/products"><ActionLabel sweep="outline">View all products</ActionLabel></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
