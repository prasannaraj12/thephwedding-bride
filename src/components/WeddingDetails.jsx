import { CalendarDays, Clock, MapPin, Heart } from 'lucide-react'
import { wedding, getVenue, mapsDirectionsUrl } from '../data/wedding.js'
import { SectionTitle } from './Ornaments.jsx'

export default function WeddingDetails() {
  const c = wedding.ceremony
  const venue = getVenue(c.venueId)

  return (
    <section id="details" className="section section-alt">
      <div className="container narrow">
        <SectionTitle eyebrow="The Auspicious Day" title="Wedding Details" />

        <div className="couple-row">
          <div>
            <p className="label">Groom</p>
            <p className="name-lg">{wedding.groom.name}</p>
          </div>
          <Heart className="couple-heart" size={22} aria-hidden="true" />
          <div>
            <p className="label">Bride</p>
            <p className="name-lg">{wedding.bride.name}</p>
          </div>
        </div>

        <dl className="detail-list">
          <div className="detail-item">
            <dt><CalendarDays size={22} aria-hidden="true" /> Date</dt>
            <dd>{c.day}, {c.date}</dd>
          </div>
          <div className="detail-item">
            <dt><Clock size={22} aria-hidden="true" /> Time</dt>
            <dd>{c.time}</dd>
          </div>
          <div className="detail-item">
            <dt><MapPin size={22} aria-hidden="true" /> Venue</dt>
            <dd>
              {venue.name}
              <span className="sub">{venue.city}</span>
              <a
                className="text-link"
                href={mapsDirectionsUrl(venue.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
