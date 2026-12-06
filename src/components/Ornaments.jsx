import { isPlaceholder } from '../data/wedding.js'

/* Small lotus motif used in dividers and headings */
export function Lotus({ size = 44, className = '' }) {
  return (
    <svg
      className={`lotus ${className}`}
      width={size}
      height={(size * 40) / 64}
      viewBox="0 0 64 40"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M32 35c-10 0-22-5-28-13 10-2 21 3 28 13z" />
        <path d="M32 35c10 0 22-5 28-13-10-2-21 3-28 13z" />
        <path d="M32 34c-8-4-14-12-15-22 8 3 13 10 15 22z" />
        <path d="M32 34c8-4 14-12 15-22-8 3-13 10-15 22z" />
      </g>
      <path d="M32 4c6 10 6 22 0 30-6-8-6-20 0-30z" fill="currentColor" />
      <path d="M14 38h36" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

/* Line — lotus — line divider */
export function Divider({ className = '' }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <span className="divider-line" />
      <Lotus size={40} />
      <span className="divider-line" />
    </div>
  )
}

/* Corner flourish for the invitation card (rotated via CSS per corner) */
export function Corner({ position }) {
  return (
    <svg className={`corner corner-${position}`} viewBox="0 0 60 60" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M4 56V24C4 13 13 4 24 4h32" />
        <path d="M10 56V26c0-9 7-16 16-16h30" />
      </g>
      <circle cx="19" cy="19" r="2.6" fill="currentColor" />
      <path d="M24 26c5-1 9-5 10-10-5 1-9 5-10 10z" fill="currentColor" opacity=".8" />
      <circle cx="4" cy="58" r="1.6" fill="currentColor" />
      <circle cx="58" cy="4" r="1.6" fill="currentColor" />
    </svg>
  )
}

/* Section heading with a small lotus above */
export function SectionTitle({ eyebrow, title }) {
  return (
    <header className="section-title">
      <Lotus size={36} />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
    </header>
  )
}

/* Renders a value; [placeholders] get a visible highlight so they are easy to spot */
export function Value({ children }) {
  if (isPlaceholder(children)) {
    return <span className="placeholder" title="Placeholder — update in src/data/wedding.js">{children}</span>
  }
  return <>{children}</>
}
