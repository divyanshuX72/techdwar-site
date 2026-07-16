/**
 * TechDwar Technologies — Testimonials
 *
 * Client testimonials for use in QuoteBlock, TestimonialCard, and carousel sections.
 */

export const testimonials = [
  {
    id: 'dr-arun-gupta',
    quote:
      'TechDwar did not just build us software. They understood our workflow, trained our staff, and stayed with us until every location was running smoothly.',
    authorName: 'Dr. Arun Gupta',
    authorRole: 'Managing Director',
    company: 'Regional Dental Clinic Chain',
    avatar: null,
    featured: true,
  },
  {
    id: 'suresh-rao',
    quote:
      'Our dispatchers now have a real-time view of every shipment. Our customers can track their own orders. The impact on our operations has been transformational.',
    authorName: 'Suresh Rao',
    authorRole: 'Operations Head',
    company: 'Mid-Size Logistics Company',
    avatar: null,
    featured: true,
  },
  {
    id: 'meera-krishnan',
    quote:
      'TechDwar took our struggling platform and turned it into infrastructure we can confidently grow on. The migration was seamless — our users did not notice a thing.',
    authorName: 'Meera Krishnan',
    authorRole: 'CTO',
    company: 'EdTech Startup',
    avatar: null,
    featured: true,
  },
  {
    id: 'rajesh-iyer',
    quote:
      'What impressed us most was their discipline. Clear documentation, honest timelines, and code quality that our own team could maintain after handover.',
    authorName: 'Rajesh Iyer',
    authorRole: 'VP of Engineering',
    company: 'Financial Services Firm',
    avatar: null,
    featured: false,
  },
  {
    id: 'ananya-desai',
    quote:
      'We evaluated five vendors. TechDwar was the only team that asked the right questions before proposing a solution. That told us everything we needed to know.',
    authorName: 'Ananya Desai',
    authorRole: 'Director of Digital',
    company: 'Retail Chain',
    avatar: null,
    featured: false,
  },
]

/**
 * Get featured testimonials.
 */
export function getFeaturedTestimonials(limit = 3) {
  return testimonials.filter((t) => t.featured).slice(0, limit)
}
