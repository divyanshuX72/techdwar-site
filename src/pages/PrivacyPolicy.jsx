import PageWrapper from '@/components/layout/PageWrapper'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'

export default function PrivacyPolicy() {
  return (
    <PageWrapper title="Privacy Policy" initial={false}>
      <SectionContainer className="pt-32 pb-20">
        <Heading level={1} size="display" className="mb-6">Privacy Policy</Heading>
        <Paragraph size="lg" color="muted">For questions about privacy and your information, contact us at <a href="mailto:info@techdwar.com">info@techdwar.com</a>.</Paragraph>
      </SectionContainer>
    </PageWrapper>
  )
}
