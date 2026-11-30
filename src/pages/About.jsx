import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Focus, Pause, Play, X } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import ActionLabel from '@/components/ui/ActionLabel'
import ImageWrapper from '@/components/ui/ImageWrapper'
import { useColorRevealItem } from '@/hooks/useTouchColorReveal'
import { NAV_CTA } from '@/constants/navigation'
import { company } from '@/data/company'
import { getPageMeta } from '@/data/metadata'
import { getLeadership, team } from '@/data/team'
import '@/styles/about-page.css'

const meta = getPageMeta('about')
const founders = getLeadership()
const office = company.offices.find(({ isPrimary }) => isPrimary)
const heroColumns = [
  [
    { src: '/images/about/cafe.jpg', label: 'Two people taking a selfie across a café table', width: 1040, height: 780 },
    { src: '/images/about/station.jpg', label: 'Two people posing outside a station with red tiled roofs' },
    { src: '/images/about/mall.jpg', label: 'Two people taking a selfie on the upper level of a shopping mall' },
  ],
  [
    { src: '/images/about/jio-institute.jpg', label: 'A person standing outside Jio Institute', width: 780, height: 1040 },
    { src: '/images/about/stackconnect-group.jpg', label: 'Seven people on stage at BrowserStack StackConnect 2025', width: 1040, height: 603 },
    { src: '/images/about/conference-portrait.jpg', label: 'An attendee wearing a conference badge in an atrium', width: 780, height: 1040 },
  ],
]
const journeyColumns = [
  [
    { src: '/images/journey/cbnxt-2026.jpg', label: 'An attendee in front of the CBNxT 2026 event banner' },
    { src: '/images/journey/build-ai.jpg', label: 'Two attendees at Build AI Group Practice ’24' },
  ],
  [
    { src: '/images/journey/trophy-photo.jpg', label: 'Two people holding a trophy together' },
    { src: '/images/journey/certificate-presentation.jpg', label: 'A participant receiving a certificate on stage' },
  ],
]
const milestones = [
  ['Enterprise incorporation / registration', '2026-04-01', '1 April 2026'],
  ['Business commencement', '2026-04-10', '10 April 2026'],
  ['Udyam registration', '2026-04-23', '23 April 2026'],
]

function EmptyFrame({ label, tone, portrait = false }) {
  return (
    <div className="about-frame" data-tone={tone} role="img" aria-label={`${label} photo placeholder`}>
      <span className="about-frame-corners" aria-hidden="true" />
      <Focus className="about-frame-mark" strokeWidth={1} aria-hidden="true" />
      <span className="about-frame-caption" aria-hidden="true">
        <span>{portrait ? 'Founder portrait' : label}</span>
        <small>Photo placeholder</small>
      </span>
    </div>
  )
}

function GalleryFrame({ label, src, width, height, copy, loading }) {
  const { isActive, isReset, interactionProps } = useColorRevealItem(src, { enabled: true })
  const img = (
    <img
      className="about-gallery-photo"
      src={src}
      alt={copy === 0 ? label : ''}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      draggable={false}
    />
  )

  if (copy === 0) {
    return (
      <button
        type="button"
        className="editorial-photo about-gallery-frame"
        aria-label={`${label}, toggle colour`}
        aria-pressed={isActive}
        data-color-active={isActive ? 'true' : undefined}
        data-color-reset={isReset ? 'true' : undefined}
        {...interactionProps}
      >
        {img}
      </button>
    )
  }

  return (
    <div
      className="editorial-photo about-gallery-frame"
      data-color-active={isActive ? 'true' : undefined}
      {...interactionProps}
    >
      {img}
    </div>
  )
}

function MovingGallery({ journey = false }) {
  const [paused, setPaused] = useState(false)
  const windowRef = useRef(null)
  const columns = journey ? journeyColumns : heroColumns
  const name = journey ? 'Company journey' : 'Team'
  const galleryId = journey ? 'journey-gallery' : 'studio-gallery'
  const ControlIcon = paused ? Play : Pause

  function handleWindowBlur(event) {
    if (windowRef.current && !windowRef.current.contains(event.relatedTarget)) {
      windowRef.current.querySelectorAll('.about-column').forEach((column) => {
        column.scrollTop = 0
      })
    }
  }

  return (
    <figure className={`about-gallery ${journey ? 'about-grid-gallery' : 'about-hero-gallery'}`} data-paused={paused}>
      <div
        ref={windowRef}
        id={galleryId}
        className="about-gallery-window"
        role="group"
        aria-label={`${name} photos`}
        onBlur={handleWindowBlur}
      >
        {columns.map((frames, column) => (
          <div key={column} className="about-column">
            <div className="about-track">
              {/* Equal groups, including their trailing gap, meet at the loop boundary. */}
              {[0, 1].map(copy => (
                <div className="about-strip" key={copy} aria-hidden={copy === 1 || undefined}>
                  {frames.map((frame) => (
                    <GalleryFrame
                      key={frame.src}
                      {...frame}
                      copy={copy}
                      loading={journey ? 'lazy' : 'eager'}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="about-motion-control" type="button" aria-controls={galleryId}
        aria-label={`${paused ? 'Play' : 'Pause'} ${name.toLowerCase()} gallery motion`}
        onClick={() => setPaused(value => !value)}>
        <ControlIcon size={14} aria-hidden="true" />
        <span>{paused ? 'Play motion' : 'Pause motion'}</span>
      </button>
    </figure>
  )
}

function Founders() {
  const directory = useRef(null)
  return (
    <section className="about-band" id="about-team" aria-labelledby="team">
      <div className="about-inner about-leadership">
        <header className="about-leadership-heading">
          <p className="about-label">Leadership</p>
          <RevealHeading as="h2" id="team" variant="wave">Meet the Founders</RevealHeading>
        </header>
        <div className="about-founders">
          {founders.map(({ id, name, role, tagline, portrait, linkedin }, index) => (
            <article key={id} className="about-founder" data-photo-card="" aria-labelledby={id}>
              <div className="about-portrait">
                {portrait
                  ? <ImageWrapper src={portrait} alt={name} interactive touchColorReveal interactiveLabel={`${name}, founder portrait, toggle colour`} className="about-founder-image" />
                  : <EmptyFrame label={name} tone={index === 0 ? 'slate' : 'stone'} portrait />}
              </div>
              <div className="about-founder-details">
                <div>
                  <h3 id={id}>{name}</h3>
                  <p>{role}</p>
                </div>
                {linkedin && (
                  <a className="about-founder-link" href={linkedin} target="_blank" rel="noopener noreferrer"
                    aria-label={`${name} on LinkedIn (opens in a new tab)`}>
                    <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                      <use href="/icons.svg#linkedin-icon" />
                    </svg>
                  </a>
                )}
              </div>
              {tagline && <p className="about-founder-note">{tagline}</p>}
            </article>
          ))}
        </div>
        <button className="about-view-team" type="button" aria-haspopup="dialog" aria-controls="team-directory"
          onClick={() => directory.current.showModal()}>
          <ActionLabel sweep="solid">View team</ActionLabel>
        </button>
        <dialog ref={directory} id="team-directory" className="about-team-directory" aria-labelledby="directory-title" data-lenis-prevent="">
          <header>
            <h3 id="directory-title">Our team</h3>
            <form method="dialog">
              <button type="submit" className="td-icon" aria-label="Close team directory"><X size={20} aria-hidden="true" /></button>
            </form>
          </header>
          <ul>
            {team.map(member => (
              <li key={member.id}>
                <div><strong>{member.name}</strong><span>{member.role}</span></div>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn (opens in a new tab)`}>
                    LinkedIn
                  </a>
                )}
              </li>
            ))}
          </ul>
        </dialog>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <PageWrapper title={meta.title} description={meta.description} structuredData={meta.structuredData}
      image={meta.ogImage} className="about-page" initial={false}>
      <section className="about-hero about-inner" aria-labelledby="about-title">
        <div className="about-hero-copy">
          <p className="about-label">About TechDwar</p>
          <RevealHeading id="about-title" variant="wave" immediate lines={['Software for the way', <em key="work">you actually work.</em>]} />
          <p className="about-intro" id="culture">
            We’re TechDwar. We get to know your team, find the tasks worth automating,
            and build custom software, websites and mobile apps around what your business needs.
          </p>
        </div>
        <MovingGallery />
      </section>
      <Founders />
      <section className="about-journey about-inner" aria-labelledby="journey-title">
        <div className="about-journey-copy">
          <p className="about-label">Our journey</p>
          <RevealHeading as="h2" id="journey-title" variant="wave">Our story starts <em>in Vasai.</em></RevealHeading>
          <p className="about-story">
            {company.name} began in April 2026 in {office.address}. We’re a micro enterprise
            with a simple standard for our work. It should feel easy for your customers to use
            and be reliable enough for your team to count on.
          </p>
          <dl className="about-record">
            {milestones.map(([label, date, display]) => (
              <div key={date}><dt>{label}</dt><dd><time dateTime={date}>{display}</time></dd></div>
            ))}
            <div><dt>Udyam registration number</dt><dd>UDYAM-MH-17-0235303</dd></div>
          </dl>
        </div>
        <MovingGallery journey />
      </section>
      <section className="about-contact" aria-labelledby="about-contact-title">
        <div className="about-contact-layout about-inner">
          <div className="about-contact-copy">
            <RevealHeading as="h2" id="about-contact-title"
              lines={['What would you like', <em key="build">to build?</em>]} />
            <p>Bring us an idea or a problem you keep running into. We’ll work out the next step together.</p>
          </div>
          <Link className="about-consultation" to={NAV_CTA.href} state={{ source: '/about' }}>
            <ActionLabel sweep="solid">{NAV_CTA.label}</ActionLabel>
          </Link>
        </div>
      </section>
    </PageWrapper>
  )
}
