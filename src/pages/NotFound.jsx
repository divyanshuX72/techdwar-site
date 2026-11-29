import PageWrapper from '@/components/layout/PageWrapper'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <PageWrapper title="Page not found" initial={false}>
      <SectionContainer className="pt-32 pb-20">
        <Heading level={1} size="display" className="mb-6">Page not found</Heading>
        <Paragraph size="lg" color="muted">We couldn’t find that page. <Link to="/">Return to the home page</Link> and explore TechDwar.</Paragraph>
      </SectionContainer>
    </PageWrapper>
  )
}
