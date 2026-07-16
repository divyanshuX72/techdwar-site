import PageWrapper from '@/components/layout/PageWrapper'
import SectionContainer from '@/components/layout/SectionContainer'
import Heading from '@/components/ui/Heading'
import Paragraph from '@/components/ui/Paragraph'

export default function Products() {
  return (
    <PageWrapper title="Products">
      <SectionContainer className="pt-32 pb-20">
        <Heading level={1} size="display" className="mb-6">Products</Heading>
        <Paragraph size="lg" color="muted">This is the Products page stub.</Paragraph>
      </SectionContainer>
    </PageWrapper>
  )
}
