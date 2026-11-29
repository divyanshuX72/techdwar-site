import { Link } from 'react-router-dom'
import RevealHeading from '@/components/ui/RevealHeading'
import ImageWrapper from '@/components/ui/ImageWrapper'
import { engineeringStack } from '@/data/homeEditorial'
import { getLeadership } from '@/data/team'
import { homepagePhoto } from '@/data/media'

export default function HomeEngineering() {
  return (
    <section className="home-engineering container-max home-section" aria-labelledby="engineering-title">
      <div className="home-spread engineering-intro">
        <div>
          <p className="home-label">Why TechDwar</p>
          <RevealHeading as="h2" id="engineering-title" lines={['Software you can', 'understand and own.']} />
          <p className="home-lede">Your team should be able to explain how its software works after handover. That starts with clear decisions about the screens, the data and the people responsible for each.</p>
          <Link className="home-text-link" to="/about">About TechDwar</Link>
        </div>
        <ImageWrapper {...homepagePhoto.detail} className="engineering-photo" interactive reveal />
      </div>
      <div className="engineering-details">
        <div>
          <h3>The founding team</h3>
          <p>Based in Vasai East, Maharashtra.</p>
          <ul className="founder-list">{getLeadership().map(({ id, name, role }) => (
            <li key={id}><strong>{name}</strong><span>{role}</span></li>
          ))}</ul>
        </div>
        <div>
          <h3>Technology behind this site</h3>
          <p>Follow an enquiry from the screen to its stored reference.</p>
          <dl className="home-tech">{engineeringStack.map(([name, purpose, detail]) => (
            <div key={name}><dt>{name} <small>{purpose}</small></dt><dd>{detail}</dd></div>
          ))}</dl>
        </div>
      </div>
    </section>
  )
}
