import { productNames, serviceNames } from './offeringNames.js'

export const enquiryIntents = { general: 'General enquiry', consultation: 'Consultation', demo: 'Product demo' }
const options = names => Object.entries(names).map(([slug, name]) => ({ slug, name }))
export const productOptions = options(productNames)
export const serviceOptions = options(serviceNames)

export function readSelection(params) {
  const product = params.get('product') || ''
  const service = params.get('service') || ''
  const intent = params.get('intent') || (product ? 'demo' : service ? 'consultation' : 'general')
  return {
    intent: Object.hasOwn(enquiryIntents, intent) ? intent : 'general',
    product: intent === 'demo' && productOptions.some(item => item.slug === product) ? product : '',
    service: intent === 'consultation' && serviceOptions.some(item => item.slug === service) ? service : '',
  }
}

export function validateEnquiry(input) {
  const fields = ['name', 'email', 'company', 'phone', 'message', 'intent', 'product', 'service', 'source']
  const data = Object.fromEntries(fields.map(key => [key, typeof input?.[key] === 'string' ? input[key].trim() : '']))
  const errors = {}
  if (!data.name || data.name.length > 100) errors.name = 'Enter your name, up to 100 characters.'
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address.'
  if (data.company.length > 160) errors.company = 'Use 160 characters or fewer.'
  if (data.phone.length > 40) errors.phone = 'Use 40 characters or fewer.'
  if (!Object.hasOwn(enquiryIntents, data.intent)) errors.intent = 'Choose an enquiry type.'
  if (data.intent === 'demo' && !productOptions.some(item => item.slug === data.product)) errors.product = 'Choose a product for your demo.'
  if (data.intent === 'consultation' && data.service && !serviceOptions.some(item => item.slug === data.service)) errors.service = 'Choose a listed service.'
  if (data.intent !== 'demo') data.product = ''
  if (data.intent !== 'consultation') data.service = ''
  if (data.message.length < 10 || data.message.length > 4000) errors.message = 'Write between 10 and 4,000 characters.'
  if (!/^\/(?!\/)[\w/-]{0,199}$/.test(data.source)) data.source = '/contact'
  return { data, errors }
}
