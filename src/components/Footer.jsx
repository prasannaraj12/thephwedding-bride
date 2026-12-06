import { Share2, ArrowUp } from 'lucide-react'
import { wedding, shareMessage, whatsappUrl } from '../data/wedding.js'
import { Lotus } from './Ornaments.jsx'

export default function Footer() {
  const c = wedding.ceremony
  return (
    <footer className="site-footer">
      <div className="temple-band" aria-hidden="true" />
      <div className="footer-inner">
        <Lotus size={44} />
        <p className="footer-thanks">
          With warm regards and blessings,
          <strong>{wedding.host.signature} &amp; Family</strong>
        </p>
        <p className="footer-names">
          {wedding.groom.name} &amp; {wedding.bride.name} · {c.date}
        </p>
        <div className="footer-actions">
          <a
            className="btn btn-light"
            href={whatsappUrl(shareMessage())}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Share2 size={18} aria-hidden="true" /> Share Invitation
          </a>
          <a className="btn btn-ghost-light" href="#invitation">
            <ArrowUp size={18} aria-hidden="true" /> Back to Top
          </a>
        </div>
      </div>
    </footer>
  )
}
