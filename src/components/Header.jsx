import { useEffect, useState } from 'react'
import { Menu, X, Share2 } from 'lucide-react'
import { wedding, shareMessage, whatsappUrl } from '../data/wedding.js'

const links = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#details', label: 'Details' },
  { href: '#events', label: 'Events' },
  { href: '#family', label: 'Family' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#invitation" className="brand" onClick={() => setOpen(false)}>
          {wedding.groom.name} <span className="amp">&amp;</span> {wedding.bride.name}
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-small btn-outline"
            aria-label="Share invitation on WhatsApp"
            href={whatsappUrl(shareMessage())}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Share2 size={16} aria-hidden="true" />
            <span>Share</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div className="temple-band" aria-hidden="true" />
    </header>
  )
}
