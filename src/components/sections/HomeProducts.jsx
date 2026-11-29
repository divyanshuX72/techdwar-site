import DentalWorkflow from './DentalWorkflow'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProductSummaries } from '@/data/products'
import { productPhotography } from '@/data/media'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import '@/styles/home-products.css'

const featured = getProductSummaries()
const stages = { live: 'Live', beta: 'Beta', 'coming-soon': 'Coming soon' }
const industries = {
  dentalone: 'Dental clinics',
  mailstorm: 'Email campaigns',
  'paynest-pro': 'HR & payroll',
}

export default function HomeProducts() {
  return (
    <section id="home-products" tabIndex={-1} className="home-products container-max home-anchor" aria-labelledby="home-products-title">
      <div className="home-products-heading">
        <div>
          <p className="home-label">Industry software</p>
          <RevealHeading as="h2" id="home-products-title">Our product portfolio</RevealHeading>
        </div>
        <Link to="/products">View all products <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="home-products-grid">
        {featured.map(({ slug, name, tagline, status }) => (
          <article key={slug} id={slug === 'dentalone' ? 'featured-work' : undefined} className="home-anchor" data-photo-card>
            <ImageWrapper {...productPhotography[slug]} interactive reveal />
            <div className="home-product-copy">
              <p className="home-product-stage"><span>{industries[slug]}</span><span>{stages[status]}</span></p>
              <h3>{name}</h3>
              <p className="home-product-summary">{tagline}</p>
              {slug === 'dentalone' && <DentalWorkflow />}
              <div className="home-product-actions">
                {slug === 'dentalone' && (
                  <a href="https://dentalone.techdwar.com">Visit DentalOne <ArrowUpRight size={17} aria-hidden="true" /></a>
                )}
                <Link to={`/contact?intent=demo&product=${slug}`} state={{ source: '/' }}
                  aria-label={`Request a ${name} demo`}>
                  {status === 'live' ? 'Request demo' : 'Ask about a demo'} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
