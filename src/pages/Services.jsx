import PageWrapper from '@/components/layout/PageWrapper'
import ServicesHero from '@/components/sections/ServicesHero'
import ServicePanel from '@/components/sections/ServicePanel'
import AdditionalCapabilities from '@/components/sections/AdditionalCapabilities'
import ServicesCTA from '@/components/sections/ServicesCTA'
import { priorityServices } from '@/data/servicesEditorial'
import '@/styles/services-page.css'

/**
 * Services — Editorial services page with centered introduction,
 * five bordered image-led service panels, additional capabilities,
 * and a closing consultation CTA.
 */
export default function Services() {
  return (
    <PageWrapper
      title="Services"
      description="Custom software development, website development, mobile apps, business automation and digital marketing from TechDwar Technologies."
      className="services-page"
      initial={false}
    >
      <ServicesHero />

      <div className="services-panels-wrap container-max">
        <p className="services-section-label">Our offerings</p>
        <div className="services-panels-stack">
          {priorityServices.map((service, index) => (
            <ServicePanel key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>

      <AdditionalCapabilities />
      <ServicesCTA />
    </PageWrapper>
  )
}
