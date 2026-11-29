import PageWrapper from '@/components/layout/PageWrapper'
import HomeHero from '@/components/sections/HomeHero'
import HomeImpact from '@/components/sections/HomeImpact'
import HomeOfferings from '@/components/sections/HomeOfferings'
import HomeAbout from '@/components/sections/HomeAbout'
import HomeLatestBlog from '@/components/sections/HomeLatestBlog'
import HomeReviews from '@/components/sections/HomeReviews'
import HomeDelivery from '@/components/sections/HomeDelivery'
import EnterpriseCTA from '@/components/sections/EnterpriseCTA'
import { homepagePhoto } from '@/data/media'
import '@/styles/home-editorial.css'

export default function Home() {
  return (
    <PageWrapper title="Enterprise Software Engineering" className="home-page" initial={false}
      description="Custom software for the way your business works. Explore TechDwar's services, products and process from first brief through launch."
      image={`https://techdwar.com${homepagePhoto.monogram.src}`}>
      <HomeHero />
      <HomeImpact />
      <HomeOfferings />
      <HomeAbout />
      <HomeDelivery />
      <HomeReviews />
      <HomeLatestBlog />
      <EnterpriseCTA />
    </PageWrapper>
  )
}
