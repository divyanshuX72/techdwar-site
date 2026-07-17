import PageWrapper from '@/components/layout/PageWrapper'
import HomeHero from '@/components/sections/HomeHero'
import EnterpriseTrust from '@/components/sections/EnterpriseTrust'
import ServicesShowcase from '@/components/sections/ServicesShowcase'

/**
 * Home — Homepage composing three enterprise sections:
 * 1. HomeHero — bespoke hero with product ecosystem preview
 * 2. EnterpriseTrust — philosophy, metrics, tech stack, commitments
 * 3. ServicesShowcase — capability-driven service cards
 */
export default function Home() {
  return (
    <PageWrapper
      title="Home"
      description="Enterprise software development, cloud solutions, and digital transformation for businesses that demand precision and scale."
    >
      <HomeHero />
      <EnterpriseTrust />
      <ServicesShowcase />
    </PageWrapper>
  )
}
