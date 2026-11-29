import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company } from '@/data/company'
import FooterBar from './FooterBar'
import Newsletter from './Newsletter'
import ActionLabel from '@/components/ui/ActionLabel'
import '@/styles/footer.css'

const { email, phone, whatsapp, mapUrl } = company.contact.general
const office = company.offices.find(({ isPrimary }) => isPrimary)
const contacts = [
  { label: 'Email', text: email, href: `mailto:${email}`, Icon: Mail },
  { label: 'Call', text: phone, href: `tel:${phone.replace(/[^+\d]/g, '')}`, Icon: Phone },
  { label: 'WhatsApp', text: whatsapp, href: `https://wa.me/${whatsapp.replace(/\D/g, '')}`, Icon: MessageCircle },
  { label: 'Office', text: `${office.city}, ${office.state}`, href: mapUrl, Icon: MapPin },
]

export default function Footer() {
  return (
    <footer id="site-footer" className="td-footer" aria-label="TechDwar">
      <div className="td-footer-frame">
        <div className="td-footer-main">
          <section aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">Contact</h2>
            <address className="td-footer-contact">
              {contacts.map(({ label, text, href, Icon }) => (
                <a key={label} href={href}>
                  <Icon size={18} aria-hidden="true" />
                  <span><small>{label}</small><ActionLabel>{text}</ActionLabel></span>
                </a>
              ))}
            </address>
          </section>
          <Newsletter />
        </div>
        <FooterBar />
      </div>
    </footer>
  )
}
