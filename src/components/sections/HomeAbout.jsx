import ActionLabel from '@/components/ui/ActionLabel'
import { Link } from 'react-router-dom'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import { contactPhoto } from '@/data/media'

export default function HomeAbout() {
  return (
    <section className="home-about home-section container-max home-spread" aria-labelledby="home-about-title">
      <div>
        <p className="home-label">About TechDwar</p>
        <RevealHeading as="h2" id="home-about-title"
          lines={['Built around', <em key="sketch">your work.</em>]} />
        <p className="home-lede">
          We get to know your workflow, then build software, websites and apps that fit.
        </p>
        <Link className="opening-contact" to="/about"><ActionLabel sweep="solid">Our story</ActionLabel></Link>
      </div>
      <ImageWrapper {...contactPhoto} className="home-about-photo" interactive reveal />
    </section>
  )
}
