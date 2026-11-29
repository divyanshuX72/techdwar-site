function ClientItem({ name, src, website, decorative }) {
  const content = (
    <>
      {src && <img src={src} alt="" width="44" height="44" decoding="async" />}
      <span>{name}</span>
    </>
  )

  if (website && !decorative) {
    return (
      <a className="client-link" href={website} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return content
}

function ClientMarks({ logos, decorative = false }) {
  return (
    <ul aria-hidden={decorative || undefined}>
      {logos.map((logo) => (
        <li key={logo.name}>
          <ClientItem {...logo} decorative={decorative} />
        </li>
      ))}
    </ul>
  )
}

export default function LogoCloud({ logos }) {
  return (
    <aside className="client-strip" aria-label="Selected clients">
      <p className="client-strip-title">Selected clients</p>
      <div className="client-window">
        <div className="client-track" data-loop={logos.length > 1}>
          <ClientMarks logos={logos} />
          {logos.length > 1 && <ClientMarks logos={logos} decorative />}
        </div>
      </div>
    </aside>
  )
}
