import ActionLabel from '@/components/ui/ActionLabel'
import { useState } from 'react'
import { company } from '@/data/company'
import { footer } from '@/data/footer'

const inbox = company.contact.general.email
const unsubscribe = `mailto:${inbox}?subject=Unsubscribe%20from%20TechDwar%20updates`

export default function Newsletter() {
  const [draft, setDraft] = useState('')
  const { headline, placeholder, buttonLabel } = footer.newsletter

  function requestSubscription(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email').trim()
    const body = `Please send TechDwar engineering updates to ${email}.`
    const href = `mailto:${inbox}?subject=Subscribe%20to%20TechDwar%20updates&body=${encodeURIComponent(body)}`
    setDraft(href)
    window.location.assign(href)
  }

  return (
    <section className="td-footer-news" aria-labelledby="footer-news-title">
      <h2 id="footer-news-title">{headline}</h2>
      <form onSubmit={requestSubscription} className="td-footer-form">
        <label className="sr-only" htmlFor="footer-email">Your email address</label>
        <input id="footer-email" name="email" type="email" autoComplete="email" required
          placeholder={placeholder} onChange={() => setDraft('')} />
        <button type="submit" title="Request a subscription by email">{buttonLabel}</button>
      </form>
      <div className="td-footer-note" role="status">
        {draft
          ? <span>Send the draft to request your subscription. <a href={draft}><ActionLabel>Open email draft</ActionLabel></a></span>
          : <a href={unsubscribe}><ActionLabel>Unsubscribe</ActionLabel></a>}
      </div>
    </section>
  )
}
