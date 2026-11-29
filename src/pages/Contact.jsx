import ActionLabel from '@/components/ui/ActionLabel'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Plus, Star } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import ContactForm from '@/components/forms/ContactForm'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import { company } from '@/data/company'
import { footer } from '@/data/footer'
import { contactPhoto } from '@/data/media'
import { getPageMeta } from '@/data/metadata'
import '@/styles/contact.css'

const meta = getPageMeta('contact')

const questions = [
  [
    'What should I include in a project enquiry?',
    'Tell us who will use it, how the work happens today, and what you\u2019d like to improve.',
  ],
  [
    'How do I arrange a product demo?',
    'Choose Product demo, select a product, and tell us which part of the workflow you\u2019d like to see.',
  ],
]

const { email, phone, whatsapp, mapUrl, mapEmbedUrl, rating } = company.contact.general
const whatsappDigits = whatsapp.replace(/\D/g, '')

/**
 * Contact — Editorial two-column project conversation page.
 * Desktop (~45% intro/photo/direct-contact/FAQ, ~55% intent-driven form).
 * Mobile order: headline -> short intro -> form -> photo -> direct contact -> FAQ.
 */
export default function Contact() {
  const location = useLocation()

  return (
    <PageWrapper
      title={meta.title}
      description={meta.description}
      className="contact-page"
      initial={false}
    >
      <div className="contact-layout container-max">
        <header className="contact-intro">
          <p className="contact-kicker">Contact TechDwar</p>
          <RevealHeading as="h1" className="contact-headline" lines={['What are you', 'working on?']} />
          <p className="contact-lead">
            Tell us what you want to build, which workflow needs attention, or which product
            you&rsquo;d like to see in action.
          </p>
        </header>

        <figure className="contact-photo-wrap">
          <ImageWrapper
            {...contactPhoto}
            loading="eager"
            fetchPriority="high"
            interactive
            reveal
            radius="md"
          />
        </figure>

        <div className="contact-form-slot">
          <ContactForm key={location.state?.formVisit || 'direct'} />
        </div>

        <aside className="contact-details" aria-label="Direct contact details">
          <h2>Prefer to reach us directly?</h2>

          <a className="contact-email" href={`mailto:${email}`}>
            <Mail size={18} aria-hidden="true" />
            <ActionLabel>{email}</ActionLabel>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <ul className="contact-direct-list">
            <li>
              <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
                <Phone size={16} aria-hidden="true" />
                <ActionLabel>Call: {phone}</ActionLabel>
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <ActionLabel>WhatsApp: {whatsapp}</ActionLabel>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          </ul>

          <div className="contact-office">
            <div className="contact-office-top">
              <div>
                <h3>{company.name}</h3>
                <p className="contact-office-name">{footer.office}</p>
              </div>
              <a
                className="contact-rating-badge"
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${rating} out of 5 stars on Google Maps`}
              >
                <span className="contact-rating-stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star key={index} size={14} fill="currentColor" strokeWidth={1.5} />
                  ))}
                </span>
                <span className="contact-rating-score">{rating}</span>
                <span className="contact-rating-label">Google</span>
              </a>
            </div>

            <a
              className="contact-map-link"
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={16} aria-hidden="true" />
              <ActionLabel>Open in Google Maps</ActionLabel>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <div className="contact-map-frame">
              <iframe
                title={`${company.name} location map — ${footer.office}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </aside>

        <section className="contact-faq" aria-labelledby="contact-questions">
          <RevealHeading as="h2" id="contact-questions">
            Before you send
          </RevealHeading>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                <span>{question}</span>
                <Plus size={16} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      </div>
    </PageWrapper>
  )
}
