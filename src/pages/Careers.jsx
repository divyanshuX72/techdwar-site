import PageWrapper from '@/components/layout/PageWrapper'
import SectionContainer from '@/components/layout/SectionContainer'
import RevealHeading from '@/components/ui/RevealHeading'
import Paragraph from '@/components/ui/Paragraph'

export default function Careers() {
  return (
    <PageWrapper title="Careers" initial={false}>
      <SectionContainer className="pt-32 pb-20">
        <RevealHeading className="text-display mb-6">Careers</RevealHeading>
        <Paragraph size="lg" color="muted">Interested in working with TechDwar? Tell us about yourself at <a href="mailto:info@techdwar.com">info@techdwar.com</a>.</Paragraph>
      </SectionContainer>
    </PageWrapper>
  )
}
