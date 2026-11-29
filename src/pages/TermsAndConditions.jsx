import PageWrapper from '@/components/layout/PageWrapper'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'

export default function TermsAndConditions() {
  return (
    <PageWrapper title="Terms and Conditions" initial={false}>
      <SectionContainer className="pt-32 pb-20">
        <Heading level={1} size="display" className="mb-6">Terms and Conditions</Heading>
        <Paragraph size="lg" color="muted">For questions about our website or services, contact us at <a href="mailto:info@techdwar.com">info@techdwar.com</a>.</Paragraph>
      </SectionContainer>
    </PageWrapper>
  )
}
