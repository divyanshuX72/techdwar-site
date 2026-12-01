/**
 * TechDwar Technologies — Canonical Product Catalog
 *
 * Three live products in portfolio order:
 * 1. DentalOne (Dental clinics)
 * 2. MailStorm (Teams running email campaigns)
 * 3. PayNest Pro (HR and payroll teams)
 */

import { productNames } from './offeringNames.js'

export const products = [
  {
    id: 'dentalone',
    slug: 'dentalone',
    name: productNames['dentalone'],
    builtFor: 'Dental clinics',
    tagline: 'Practice management from reception scheduling through clinical charting and billing.',
    status: 'live',
    website: 'https://dentalone.techdwar.com',
    overview:
      'DentalOne brings patient records, appointment scheduling, treatment notes, billing, and supply tracking into one workspace for dental practices.',
    problem:
      'Many clinics juggle paper registers, standalone appointment calendars, and separate billing tools, making it harder for reception and clinicians to share one record.',
    solution:
      'DentalOne keeps the visit calendar, clinical treatment chart, and patient invoice connected in a single clinic workflow.',
    features: [
      { title: 'Appointment Scheduling', description: 'Book clinic visits, manage chair availability, and view daily arrivals.' },
      { title: 'Treatment Recording', description: 'Maintain patient treatment histories, visual tooth charts, and clinical notes.' },
      { title: 'Billing & Invoicing', description: 'Prepare invoices directly from completed clinic treatments and track payments.' },
      { title: 'Patient Management', description: 'Keep contact details, visit history, and radiographs organised per patient.' },
      { title: 'Inventory Tracking', description: 'Monitor clinical consumables and stock levels across the practice.' },
      { title: 'Clinic Reporting', description: 'Review daily visits, treatment summaries, and billing totals.' },
    ],
    workflow: [
      { title: 'Schedule', step: 'Reception books the visit in the clinic calendar.' },
      { title: 'Treat', step: 'The clinician records the treatment in the patient\u2019s chart.' },
      { title: 'Bill', step: 'The front desk prepares an invoice for the completed treatment.' },
    ],
    faq: [
      { question: 'Is DentalOne suitable for small clinics?', answer: 'Yes. DentalOne is built to support solo practices as well as multi-chair dental clinics.' },
      { question: 'Can we migrate existing patient records?', answer: 'We help structure and import existing patient lists and visit histories during onboarding.' },
    ],
    seo: {
      title: 'DentalOne — Dental Practice Management Software',
      description: 'Dental clinic management software covering scheduling, treatment recording, and billing.',
      keywords: ['DentalOne', 'dental clinic software', 'practice management'],
    },
  },
  {
    id: 'mailstorm',
    slug: 'mailstorm',
    name: productNames['mailstorm'],
    builtFor: 'Teams running email campaigns',
    tagline: 'Import contacts, organize audiences, schedule campaigns, and track delivery status.',
    status: 'live',
    website: 'https://mailstorm.techdwar.com',
    overview:
      'MailStorm helps teams prepare and run structured email campaigns from one workflow — from importing CSV or Excel contact lists to scheduling sends and checking recipient delivery status.',
    problem:
      'Running outreach across scattered spreadsheets makes it hard to keep recipient groups clean, personalize messages consistently, or check which emails bounced.',
    solution:
      'MailStorm keeps contact imports, audience grouping, template personalisation, campaign scheduling, and recipient status checks in one campaign flow.',
    features: [
      { title: 'CSV & Excel Import', description: 'Bring existing contact lists into campaigns from CSV or Excel files.' },
      { title: 'Audience Grouping', description: 'Organise imported contacts into targeted campaign groups.' },
      { title: 'Template Personalisation', description: 'Customise email templates with recipient details before sending.' },
      { title: 'Campaign Scheduling', description: 'Prepare a campaign and schedule when it goes out to the selected audience.' },
      { title: 'Delivery & Bounce Review', description: 'Check delivery and bounce status across recipients once a campaign runs.' },
    ],
    workflow: [
      { title: 'Audience', step: 'Import contacts from CSV or Excel and organize them into campaign groups.' },
      { title: 'Campaign', step: 'Personalize an email template and schedule when the campaign goes out.' },
      { title: 'Delivery', step: 'Review recipient delivery and bounce statuses for the completed run.' },
    ],
    faq: [
      { question: 'How do teams bring contacts into MailStorm?', answer: 'Contacts can be imported directly from CSV or Excel files and grouped for specific campaigns.' },
      { question: 'Can we check whether campaign emails delivered or bounced?', answer: 'Yes. MailStorm tracks delivery and bounce status at the recipient level so teams can review campaign outcomes.' },
    ],
    seo: {
      title: 'MailStorm — Email Campaign Management Software',
      description: 'Import CSV or Excel contact lists, personalize templates, schedule email campaigns, and review delivery or bounce status.',
      keywords: ['MailStorm', 'email campaign software', 'CSV contact import', 'campaign scheduling'],
    },
  },
  {
    id: 'paynest-pro',
    slug: 'paynest-pro',
    name: productNames['paynest-pro'],
    builtFor: 'HR and payroll teams',
    tagline: 'Attendance, leave deductions, statutory calculations, and payslip preparation in one payroll workflow.',
    status: 'live',
    website: 'https://paynest.techdwar.com',
    overview:
      'PayNest Pro brings employee leave records, attendance-based salary calculations, statutory deductions, payroll registers, and PDF payslip exports together for HR and payroll teams.',
    problem:
      'Reconciling attendance sheets, leave balances, and salary deduction spreadsheets every month takes repetitive manual checking before payslips can be issued.',
    solution:
      'PayNest Pro keeps employee leave, salary calculations, and pay-run summaries in one workspace so payroll preparers can review numbers clearly.',
    features: [
      { title: 'Leave & Attendance Review', description: 'Review attendance records and leave deductions before running monthly pay.' },
      { title: 'Automated Payroll Calculations', description: 'Compute gross pay, leave deductions, PF, ESI, TDS, and professional tax.' },
      { title: 'PDF Payslip Export', description: 'Generate formatted employee salary slips in PDF alongside Excel bulk import and export.' },
      { title: 'Payroll Registers & Analytics', description: 'Inspect monthly pay-run totals, cost summaries, and operational analytics.' },
      { title: 'Employee Self-Service', description: 'Give staff access to payslips and leave requests.' },
    ],
    workflow: [
      { title: 'Review leave', step: 'Check employee leave and attendance entries for the pay period.' },
      { title: 'Prepare payroll', step: 'Calculate salary components, leave deductions, PF, ESI, TDS, and professional tax.' },
      { title: 'Review the pay run', step: 'Inspect the payroll register and export PDF salary slips.' },
    ],
    faq: [
      { question: 'What payroll deductions does PayNest Pro calculate?', answer: 'PayNest Pro calculates attendance-based salary totals, leave deductions, PF, ESI, TDS, and professional tax.' },
      { question: 'Can payroll data be exported?', answer: 'Yes. Teams can export PDF payslips and use Excel bulk import and export for payroll records.' },
    ],
    seo: {
      title: 'PayNest Pro — Payroll & HR Management Software',
      description: 'Payroll preparation and HR management software for reviewing leave, calculating salary deductions, and generating payslips.',
      keywords: ['PayNest Pro', 'payroll software', 'leave management', 'payslip export'],
    },
  },
]

/**
 * Get a product by its slug.
 */
export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null
}

/**
 * Get all products as summary items.
 */
export function getProductSummaries() {
  return products.map(({ id, slug, name, builtFor, tagline, status, website }) => ({
    id,
    slug,
    name,
    builtFor,
    tagline,
    status,
    website,
  }))
}
