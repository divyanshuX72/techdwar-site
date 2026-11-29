import RevealHeading from '@/components/ui/RevealHeading'

const workflows = [
  ['Orders across sheets', 'Enter orders once'],
  ['Approvals lost in chat', 'Track approvals'],
  ['Manual reports', 'Scheduled reports'],
]

export default function HomeImpact() {
  return (
    <section className="home-impact home-section container-max" aria-labelledby="impact-title">
      <RevealHeading as="h2" id="impact-title">Cut the busywork.</RevealHeading>
      <table aria-labelledby="impact-title">
        <thead><tr><th scope="col">Before TechDwar</th><th scope="col">With TechDwar</th></tr></thead>
        <tbody>
          {workflows.map(([today, improved]) => (
            <tr key={today}><td>{today}</td><td>{improved}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
