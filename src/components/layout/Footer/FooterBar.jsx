import Brand from '@/components/layout/Navbar/Brand'
import { SOCIAL_LINKS } from '@/constants/social'
import { company } from '@/data/company'
import { footer } from '@/data/footer'

const socialProfiles = [
  ...SOCIAL_LINKS.filter(({ label }) => ['LinkedIn', 'Instagram'].includes(label)),
  { label: 'WhatsApp', href: `https://wa.me/${company.contact.general.whatsapp.replace(/\D/g, '')}` },
]

export default function FooterBar() {
  return (
    <div className="td-footer-bottom">
      <Brand footer />
      <p className="td-footer-description">{footer.description}</p>
      <nav aria-label="Social media" className="td-footer-social">
        {socialProfiles.map(({ label, href }) => (
          <a key={label} href={href} aria-label={label} title={label}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <use href={`/icons.svg#${label.toLowerCase()}-icon`} />
            </svg>
          </a>
        ))}
      </nav>
      <small className="td-footer-credit">
        {footer.copyright.replace('{year}', String(new Date().getFullYear()))}
        <span>Made with <span className="td-footer-heart" role="img" aria-label="love">♥</span></span>
      </small>
    </div>
  )
}
