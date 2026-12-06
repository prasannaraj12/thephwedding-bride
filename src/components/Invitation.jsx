import { Share2 } from 'lucide-react'
import { wedding, getVenue, shareMessage, whatsappUrl } from '../data/wedding.js'
import { Corner, Divider, Lotus, Value } from './Ornaments.jsx'

export default function Invitation() {
  const c = wedding.ceremony
  const venue = getVenue(c.venueId)

  return (
    <section id="invitation" className="section section-invitation">
      <div className="invite-card">
        <Corner position="tl" />
        <Corner position="tr" />
        <Corner position="bl" />
        <Corner position="br" />

        <Lotus size={56} className="invite-lotus" />
        <p className="blessing">With the blessings of the Almighty</p>

        <p className="salutation">Dear Family and Friends,</p>
        <p className="invite-text">
          With immense joy and happiness, I cordially invite you and your family to grace
          the wedding ceremony of my beloved son
        </p>

        <h1 className="couple">
          <span className="couple-name">{wedding.groom.name}</span>
          <span className="couple-with">with</span>
          <span className="couple-name">{wedding.bride.name}</span>
        </h1>
        {wedding.bride.parents && (
          <p className="bride-parents">
            Daughter of <Value>{wedding.bride.parents}</Value>
          </p>
        )}

        <Divider />

        <p className="invite-when">
          <strong>{c.day}, {c.date}</strong>
          <span>{c.time}</span>
          <span>{venue.name}, {venue.city}</span>
        </p>

        <p className="invite-text">
          Your gracious presence and blessings will make this special occasion even more
          memorable for our family.
        </p>

        <p className="signoff">
          <span>Cordially invited by,</span>
          <strong>{wedding.host.signature} &amp; Family</strong>
        </p>

        <div className="invite-actions">
          <a className="btn" href="#details">View Wedding Details</a>
          <a
            className="btn btn-outline"
            href={whatsappUrl(shareMessage())}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Share2 size={18} aria-hidden="true" /> Share on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
