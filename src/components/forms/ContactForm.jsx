import ActionLabel from '@/components/ui/ActionLabel'
import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { enquiryIntents, productOptions, readSelection, serviceOptions, validateEnquiry } from '@/data/enquiries'

const intentCopy = {
  general: {
    heading: 'Send an enquiry',
    messageLabel: 'What would you like to discuss?',
    submitLabel: 'Send enquiry',
  },
  consultation: {
    heading: 'Tell us about your project',
    messageLabel: 'What should work better for your team?',
    submitLabel: 'Request a consultation',
  },
  demo: {
    heading: 'See a product in action',
    messageLabel: 'What would you like us to show you?',
    submitLabel: 'Request a demo',
  },
}

const identityFields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', maxLength: 100, required: true },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', maxLength: 160 },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', maxLength: 40 },
]

function Field({ name, label, optional, error, children }) {
  return (
    <div className="enquiry-field">
      <label htmlFor={`enquiry-${name}`}>
        {label}
        {optional && <small>Optional</small>}
      </label>
      {children}
      {error && (
        <span id={`error-${name}`} className="enquiry-error">
          {error}
        </span>
      )}
    </div>
  )
}

/**
 * ContactForm — Intent-aware enquiry form supporting General enquiry,
 * Consultation (shared service catalogue), and Product demo (DentalOne,
 * MailStorm, PayNest Pro). Retains user input across intent switches and
 * failed network attempts.
 */
export default function ContactForm() {
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const { intent, product, service } = readSelection(params)
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const pending = useRef(false)
  const attempt = useRef(null)
  const receiptHeading = useRef(null)
  const formHeading = useRef(null)
  const source = location.state?.source || '/contact'
  const saved = receipt && receipt.search === location.search

  useEffect(() => {
    if (saved) receiptHeading.current?.focus()
  }, [saved])

  function select(nextIntent, option = '') {
    const next = new URLSearchParams()
    next.set('intent', nextIntent)
    if (option) next.set(nextIntent === 'demo' ? 'product' : 'service', option)
    setParams(next, { replace: true, state: { ...location.state, source, keepContactScroll: true } })
    setErrors({})
    setFailure('')
    setReceipt(null)
  }

  function inputProps(name) {
    return {
      id: `enquiry-${name}`,
      name,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `error-${name}` : undefined,
    }
  }

  function showErrors(form, messages) {
    setErrors(messages)
    requestAnimationFrame(() => form.elements.namedItem(Object.keys(messages)[0])?.focus?.())
  }

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    const { data, errors: issues } = validateEnquiry({ ...fields, intent, product, service, source })
    setFailure('')
    if (Object.keys(issues).length) return showErrors(form, issues)
    setErrors({})
    pending.current = true
    setBusy(true)
    try {
      const body = JSON.stringify(data)
      if (attempt.current?.body !== body) attempt.current = { body, key: crypto.randomUUID() }
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        body,
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': attempt.current.key },
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (response.status === 422 && result.errors) return showErrors(form, result.errors)
      if (!response.ok || typeof result.reference !== 'string' || !result.reference.startsWith('TD-')) {
        throw new Error()
      }
      setReceipt({ reference: result.reference, email: data.email, intent, search: location.search })
      attempt.current = null
    } catch {
      setFailure('We couldn’t confirm your request. Your details are still here. Please try again.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }

  if (saved) {
    return (
      <section className="enquiry-panel enquiry-receipt">
        <Check size={30} aria-hidden="true" />
        <h2 ref={receiptHeading} tabIndex={-1}>
          Enquiry received.
        </h2>
        <p>
          {receipt.intent === 'general'
            ? 'Your message is saved.'
            : 'Your request is saved. The team will arrange a time with you by email.'}
        </p>
        <dl>
          <dt>Reference</dt>
          <dd>{receipt.reference}</dd>
          <dt>Reply address</dt>
          <dd>{receipt.email}</dd>
        </dl>
        <button
          type="button"
          className="enquiry-submit"
          onClick={() => {
            setReceipt(null)
            requestAnimationFrame(() => formHeading.current?.focus())
          }}
        >
          <ActionLabel sweep="solid">Start another enquiry</ActionLabel>
        </button>
      </section>
    )
  }

  const demo = intent === 'demo'
  const choice = demo ? 'product' : 'service'
  const copy = intentCopy[intent] || intentCopy.general

  return (
    <form className="enquiry-panel" noValidate aria-labelledby="enquiry-title" onSubmit={submit}>
      <h2 id="enquiry-title" tabIndex={-1} ref={formHeading}>
        {copy.heading}
      </h2>
      <fieldset disabled={busy} className="enquiry-fields">
        <fieldset className="enquiry-types">
          <legend>How can we help?</legend>
          <div>
            {Object.entries(enquiryIntents).map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="intent"
                  value={value}
                  checked={intent === value}
                  onChange={() => select(value)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {intent !== 'general' && (
          <Field name={choice} label={demo ? 'Product' : 'Service'} optional={!demo} error={errors[choice]}>
            <select
              {...inputProps(choice)}
              required={demo}
              value={demo ? product : service}
              onChange={(event) => select(intent, event.target.value)}
            >
              <option value="">{demo ? 'Choose a product' : 'To be decided'}</option>
              {(demo ? productOptions : serviceOptions).map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
        )}

        <div className="enquiry-identities">
          {identityFields.map(({ name, label, required, ...attrs }) => (
            <Field key={name} name={name} label={label} optional={!required} error={errors[name]}>
              <input {...inputProps(name)} required={required} {...attrs} />
            </Field>
          ))}
        </div>

        <Field name="message" label={copy.messageLabel} error={errors.message}>
          <textarea {...inputProps('message')} rows={4} required minLength={10} maxLength={4000} />
        </Field>

        {failure && (
          <p role="alert" className="enquiry-error">
            {failure}
          </p>
        )}

        <button className="enquiry-submit" type="submit" disabled={busy}>
          <ActionLabel sweep="solid">{busy ? 'Sending…' : failure ? 'Try again' : copy.submitLabel}</ActionLabel>
        </button>
      </fieldset>
    </form>
  )
}
