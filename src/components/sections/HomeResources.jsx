import RevealHeading from '@/components/ui/RevealHeading'
import FAQAccordion from './FAQAccordion'
import { homeQuestions } from '@/data/homeEditorial'

export default function HomeResources() {
  return (
      <section id="home-faq" tabIndex={-1} className="home-faq home-section home-spread container-max home-anchor" aria-labelledby="faq-title">
        <div><p className="home-label">Project enquiries</p><RevealHeading as="h2" id="faq-title">Common questions</RevealHeading></div>
        <FAQAccordion items={homeQuestions} />
      </section>
  )
}
