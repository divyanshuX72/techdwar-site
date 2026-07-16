/**
 * TechDwar Technologies — Product Catalog
 *
 * Three core products: DentalOne, PayNest Pro, NyaySaathi.
 * Each product has a full data model for dedicated product pages.
 */

export const products = [
  {
    id: 'dentalone',
    slug: 'dentalone',
    name: 'DentalOne',
    tagline: 'Complete practice management for modern dental clinics.',
    status: 'live', // live | beta | coming-soon
    overview:
      'DentalOne is an all-in-one practice management platform built for dental clinics of every size. It handles patient records, appointment scheduling, treatment planning, billing, inventory, and clinical documentation — so your team can focus on patient care instead of paperwork.',
    problem:
      'Most dental clinics still rely on fragmented tools — paper records, spreadsheets, disconnected billing software, and manual appointment books. This leads to missed appointments, billing errors, lost patient histories, and operational chaos.',
    solution:
      'DentalOne brings every aspect of clinic management into a single, integrated platform. From the moment a patient books an appointment to treatment completion and follow-up, every interaction is tracked, documented, and accessible.',
    features: [
      { title: 'Patient Management', description: 'Complete patient profiles with medical history, treatment records, X-rays, and communication log.' },
      { title: 'Appointment Scheduling', description: 'Visual calendar with drag-and-drop scheduling, automated reminders, and waitlist management.' },
      { title: 'Treatment Planning', description: 'Visual tooth charts, treatment plan builder, cost estimates, and patient consent management.' },
      { title: 'Billing & Invoicing', description: 'Automated invoice generation, insurance claim tracking, payment plans, and financial reporting.' },
      { title: 'Inventory Management', description: 'Track dental supplies, set reorder alerts, and manage vendor relationships.' },
      { title: 'Clinical Documentation', description: 'Structured clinical notes, treatment templates, and regulatory-compliant record keeping.' },
    ],
    modules: [
      { name: 'Core', description: 'Patient records, scheduling, and clinical documentation.' },
      { name: 'Billing', description: 'Invoicing, payments, insurance claims, and financial reporting.' },
      { name: 'Inventory', description: 'Supply tracking, vendor management, and purchase orders.' },
      { name: 'Analytics', description: 'Practice performance dashboards and patient analytics.' },
      { name: 'Communication', description: 'SMS/email reminders, patient portal, and feedback collection.' },
    ],
    benefits: [
      'Reduce no-shows by 40% with automated reminders',
      'Cut billing errors by 90% with automated invoicing',
      'Save 2 hours daily per staff member on paperwork',
      'Complete audit trail for regulatory compliance',
      'Access patient data securely from any device',
    ],
    gallery: [],
    screenshots: [],
    workflow: [
      { step: 'Patient books appointment online or via reception.', title: 'Book' },
      { step: 'Patient record auto-populated with history and preferences.', title: 'Check In' },
      { step: 'Dentist creates treatment plan with visual tooth chart.', title: 'Treat' },
      { step: 'Invoice generated automatically. Payment processed.', title: 'Bill' },
      { step: 'Follow-up scheduled. Feedback collected.', title: 'Follow Up' },
    ],
    pricing: {
      model: 'Per clinic, per month',
      note: 'Contact us for custom pricing based on your clinic size and requirements.',
      tiers: [
        { name: 'Starter', description: 'For solo practitioners', price: null },
        { name: 'Professional', description: 'For growing clinics', price: null },
        { name: 'Enterprise', description: 'For multi-location practices', price: null },
      ],
    },
    roadmap: [
      { quarter: 'Q3 2025', items: ['AI-assisted treatment recommendations', 'Patient mobile app'] },
      { quarter: 'Q4 2025', items: ['Multi-location management', 'Advanced analytics dashboard'] },
      { quarter: 'Q1 2026', items: ['Insurance claim automation', 'Telehealth integration'] },
    ],
    faq: [
      { question: 'Is DentalOne suitable for small clinics?', answer: 'Yes. DentalOne scales from solo practitioners to multi-location practices. The Starter tier is designed specifically for small clinics with 1–3 dentists.' },
      { question: 'Can we migrate our existing patient data?', answer: 'Absolutely. We provide a guided data migration service that imports patient records, treatment history, and financial data from your current system.' },
      { question: 'Is the data stored securely?', answer: 'DentalOne is hosted on AWS with encryption at rest and in transit, role-based access control, and regular security audits. We comply with healthcare data regulations.' },
    ],
    seo: {
      title: 'DentalOne — Dental Practice Management Software',
      description: 'Complete dental clinic management: patient records, scheduling, treatment planning, billing, and inventory in one platform.',
      keywords: ['dental software', 'dental practice management', 'clinic management', 'dental EHR'],
    },
  },
  {
    id: 'paynest-pro',
    slug: 'paynest-pro',
    name: 'PayNest Pro',
    tagline: 'Payroll and HR management simplified for growing businesses.',
    status: 'beta',
    overview:
      'PayNest Pro automates payroll processing, tax compliance, leave management, and employee self-service for small and mid-size businesses. It handles the complexity of Indian payroll — PF, ESI, TDS, professional tax — so you don\'t have to.',
    problem:
      'Payroll processing in India is complicated. Between PF contributions, ESI calculations, TDS deductions, professional tax, and ever-changing compliance rules, most businesses rely on manual calculations or expensive enterprise software designed for much larger organisations.',
    solution:
      'PayNest Pro brings enterprise-grade payroll accuracy to growing businesses at an accessible price. Automated calculations, compliance updates, and employee self-service eliminate the spreadsheet chaos that causes delayed salaries and compliance penalties.',
    features: [
      { title: 'Automated Payroll', description: 'One-click payroll processing with automatic PF, ESI, TDS, and professional tax calculations.' },
      { title: 'Leave Management', description: 'Configurable leave policies, calendar integration, and self-service leave applications.' },
      { title: 'Tax Compliance', description: 'Automatic Form 16, PF returns, ESI returns, and professional tax filings.' },
      { title: 'Employee Self-Service', description: 'Payslip access, tax declarations, reimbursement requests, and document uploads.' },
      { title: 'Attendance Tracking', description: 'Biometric integration, GPS check-in, and shift management.' },
      { title: 'Reporting', description: 'Payroll registers, cost centre analysis, and statutory compliance reports.' },
    ],
    modules: [
      { name: 'Payroll Engine', description: 'Salary calculations, deductions, and disbursement processing.' },
      { name: 'Compliance', description: 'PF, ESI, TDS, and professional tax management.' },
      { name: 'Leave & Attendance', description: 'Leave policies, attendance tracking, and shift management.' },
      { name: 'Employee Portal', description: 'Self-service portal for payslips, tax declarations, and HR requests.' },
      { name: 'Reports', description: 'Statutory reports, MIS reports, and analytics.' },
    ],
    benefits: [
      'Process payroll in under 10 minutes for up to 500 employees',
      'Automatic compliance with latest PF, ESI, and TDS rules',
      'Eliminate manual calculation errors and compliance penalties',
      'Employee self-service reduces HR team workload by 60%',
      'Bank-grade security with encrypted data storage',
    ],
    gallery: [],
    screenshots: [],
    workflow: [
      { step: 'HR configures salary structure and policies.', title: 'Setup' },
      { step: 'Attendance and leave data synced automatically.', title: 'Track' },
      { step: 'System calculates gross, deductions, and net pay.', title: 'Calculate' },
      { step: 'Payslips generated and salaries disbursed.', title: 'Disburse' },
      { step: 'Statutory filings prepared and submitted.', title: 'Comply' },
    ],
    pricing: {
      model: 'Per employee, per month',
      note: 'Contact us for volume pricing. Free setup for the first 3 months.',
      tiers: [
        { name: 'Essential', description: 'Payroll and compliance', price: null },
        { name: 'Growth', description: 'Payroll, leave, and self-service', price: null },
        { name: 'Enterprise', description: 'Full HR suite with custom integrations', price: null },
      ],
    },
    roadmap: [
      { quarter: 'Q3 2025', items: ['Multi-entity payroll', 'Custom approval workflows'] },
      { quarter: 'Q4 2025', items: ['Expense management module', 'Performance review integration'] },
      { quarter: 'Q1 2026', items: ['AI salary benchmarking', 'International payroll support'] },
    ],
    faq: [
      { question: 'Is PayNest Pro compliant with Indian payroll regulations?', answer: 'Yes. We automatically update calculations whenever PF, ESI, TDS, or professional tax rules change. Our compliance team monitors regulatory changes continuously.' },
      { question: 'Can we integrate with our existing HRMS?', answer: 'Yes. PayNest Pro provides REST APIs for integration with existing HR, ERP, and accounting systems.' },
      { question: 'How is employee data secured?', answer: 'All data is encrypted at rest and in transit, stored in SOC 2 compliant data centres, and access is controlled through role-based permissions.' },
    ],
    seo: {
      title: 'PayNest Pro — Payroll & HR Management Software',
      description: 'Automated payroll processing, tax compliance, and HR management for Indian businesses. PF, ESI, TDS handled automatically.',
      keywords: ['payroll software India', 'HR management', 'PF ESI TDS', 'salary processing'],
    },
  },
  {
    id: 'nyaysaathi',
    slug: 'nyaysaathi',
    name: 'NyaySaathi',
    tagline: 'Legal case management and client portal for law firms.',
    status: 'coming-soon',
    overview:
      'NyaySaathi is a case management platform designed for Indian law firms and legal departments. It organises cases, tracks court dates, manages documents, and provides a secure client portal — replacing the paper files and spreadsheets that most legal practices still depend on.',
    problem:
      'Legal professionals in India manage cases across multiple courts, track hundreds of deadlines, and handle sensitive documents — often using paper files, WhatsApp, and spreadsheets. This leads to missed deadlines, lost documents, and poor client communication.',
    solution:
      'NyaySaathi digitises legal practice management with a purpose-built platform that understands Indian court systems, cause list tracking, and legal document workflows. It is built by lawyers and engineers together.',
    features: [
      { title: 'Case Management', description: 'Organised case files with timelines, linked documents, notes, and task assignments.' },
      { title: 'Court Calendar', description: 'Automated court date tracking with cause list integration and hearing reminders.' },
      { title: 'Document Management', description: 'Secure document storage, version control, and sharing with role-based access.' },
      { title: 'Client Portal', description: 'Clients can view case status, share documents, and communicate securely.' },
      { title: 'Billing & Time Tracking', description: 'Time entries, invoice generation, and payment tracking.' },
      { title: 'Research Library', description: 'Internal knowledge base with case law references and document templates.' },
    ],
    modules: [
      { name: 'Case Files', description: 'Complete case lifecycle management.' },
      { name: 'Calendar', description: 'Court dates, deadlines, and hearing reminders.' },
      { name: 'Documents', description: 'Secure storage and collaboration.' },
      { name: 'Client Portal', description: 'External client access and communication.' },
      { name: 'Billing', description: 'Time tracking, invoicing, and payments.' },
    ],
    benefits: [
      'Never miss a court date with automated reminders',
      'Reduce document search time by 80%',
      'Improve client communication and satisfaction',
      'Secure, compliant document management',
      'Track team productivity and case economics',
    ],
    gallery: [],
    screenshots: [],
    workflow: [
      { step: 'New case created with client and court details.', title: 'Create' },
      { step: 'Documents uploaded and organised by category.', title: 'Organise' },
      { step: 'Court dates synced and reminders set.', title: 'Track' },
      { step: 'Case updates shared with client through portal.', title: 'Communicate' },
      { step: 'Time tracked, invoice generated, payment collected.', title: 'Bill' },
    ],
    pricing: {
      model: 'Per advocate, per month',
      note: 'Early access pricing available. Contact us to join the waitlist.',
      tiers: [
        { name: 'Solo', description: 'For individual advocates', price: null },
        { name: 'Firm', description: 'For law firms with 5–50 advocates', price: null },
        { name: 'Enterprise', description: 'For large firms and legal departments', price: null },
      ],
    },
    roadmap: [
      { quarter: 'Q4 2025', items: ['Beta launch with core case management', 'Client portal'] },
      { quarter: 'Q1 2026', items: ['Court cause list integration', 'Document templates'] },
      { quarter: 'Q2 2026', items: ['AI-assisted legal research', 'Multi-language support'] },
    ],
    faq: [
      { question: 'When will NyaySaathi be available?', answer: 'We are currently in closed beta. You can join our waitlist to get early access and help shape the product.' },
      { question: 'Is it designed for Indian courts?', answer: 'Yes. NyaySaathi is built specifically for the Indian legal system, including district courts, high courts, tribunals, and the Supreme Court.' },
      { question: 'How is client data protected?', answer: 'Attorney-client privilege is paramount. All data is encrypted, access-controlled, and stored in compliance with data protection regulations. We never access client data.' },
    ],
    seo: {
      title: 'NyaySaathi — Legal Case Management Software',
      description: 'Case management, court calendar, document management, and client portal for Indian law firms. Built for the Indian legal system.',
      keywords: ['legal software India', 'case management', 'law firm software', 'court management'],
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
 * Get all products as summary cards.
 */
export function getProductSummaries() {
  return products.map(({ id, slug, name, tagline, status }) => ({
    id,
    slug,
    name,
    tagline,
    status,
  }))
}
