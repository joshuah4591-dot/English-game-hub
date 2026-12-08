export default function FractionText({ text }) {
  const parts = String(text ?? '').split(
    /(\d+\/\d+)/g
  )

  return (
    <span style={{
      display: 'inline',
      lineHeight: 1.5,
      whiteSpace: 'pre-wrap'
    }}>
      {parts.map((part, i) => {
        const match = part.match(/^(\d+)\/(\d+)$/)

        if (!match) {
          return <span key={i}>{part}</span>
        }

        return (
          <span
            key={i}
            aria-label={`${match[1]} over ${match[2]}`}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              verticalAlign: 'middle',
              textAlign: 'center',
              lineHeight: 1.1,
              margin: '3px 5px',
              fontSize: '0.9em',
              minWidth: '0.8em'
            }}
          >
            <span style={{
              borderBottom: '2px solid currentColor',
              padding: '2px 5px'
            }}>
              {match[1]}
            </span>

            <span style={{
              padding: '2px 5px'
            }}>
              {match[2]}
            </span>
          </span>
        )
      })}
    </span>
  )
}