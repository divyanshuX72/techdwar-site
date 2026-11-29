import ProjectWalkthrough from '@/components/ui/ProjectWalkthrough'
import RevealHeading from '@/components/ui/RevealHeading'
import { apnaDental } from '@/data/media'

export function HomeClientWork() {
  return (
    <section id="client-work" tabIndex={-1} className="home-client container-max home-section home-anchor" aria-labelledby="client-title">
      <div className="home-spread" data-photo-card>
        <div>
          <p className="home-label">Client work &middot; {apnaDental.name}</p>
          <RevealHeading as="h2" id="client-title" lines={['From finding a treatment', 'to requesting an appointment.']} />
          <p className="home-lede">A treatment catalogue, clinic directions and WhatsApp appointment enquiries in one patient website.</p>
          <div className="case-links">
            <a className="home-text-link" href={apnaDental.website} target="_blank" rel="noopener noreferrer">Visit the clinic website</a>
            <a className="home-text-link" href={apnaDental.source} target="_blank" rel="noopener noreferrer">View the project source</a>
          </div>
        </div>
        <ProjectWalkthrough poster="/images/editorial/apna-dental-website.webp"
          src="/images/editorial/apna-dental-walkthrough.webm"
          alt="Apna Dental Clinic's website showing treatment options and its Book Now button."
          caption="Clinic website &middot; 7-second silent walkthrough" />
      </div>
    </section>
  )
}
