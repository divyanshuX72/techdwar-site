import { cn } from '@/utils/cn'
import SectionContainer from '@/components/layout/SectionContainer'

/**
 * SplitLayout — Flexible split section accepting left/right render props or children.
 *
 * @prop {'50/50'|'40/60'|'60/40'} ratio
 * @prop {'top'|'center'|'bottom'} align
 * @prop {React.ReactNode} left
 * @prop {React.ReactNode} right
 */
export default function SplitLayout({
  ratio = '50/50',
  align = 'center',
  left,
  right,
  className,
  ...props
}) {
  const ratioClasses = {
    '50/50': 'lg:grid-cols-2',
    '40/60': 'lg:grid-cols-[4fr_6fr]',
    '60/40': 'lg:grid-cols-[6fr_4fr]',
  }

  const alignClasses = {
    top: 'items-start',
    center: 'items-center',
    bottom: 'items-end',
  }

  return (
    <SectionContainer className={className} {...props}>
      <div
        className={cn(
          'grid grid-cols-1 gap-12 lg:gap-20',
          ratioClasses[ratio],
          alignClasses[align]
        )}
      >
        <div className="w-full">{left}</div>
        <div className="w-full">{right}</div>
      </div>
    </SectionContainer>
  )
}
