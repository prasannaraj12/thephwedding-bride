import { Clock, MapPin } from 'lucide-react'
import { wedding, getVenue, mapsDirectionsUrl } from '../data/wedding.js'
import { SectionTitle } from './Ornaments.jsx'

export default function Events() {
  return (
    <section id="events" className="section">
      <div className="container">
        <SectionTitle eyebrow="Celebrations" title="Wedding Events" />

        <ol className="events">
          {wedding.events.map((ev) => {
            const venue = getVenue(ev.venueId)
            const [dayNum, ...rest] = ev.date.split(' ')
            return (
              <li key={ev.name} className={`event ${ev.highlight ? 'is-main' : ''}`}>
                <div className="event-date" aria-hidden="true">
                  <span className="event-day">{dayNum}</span>
                  <span className="event-month">{rest.join(' ')}</span>
                </div>
                <div className="event-body">
                  <h3>{ev.name}</h3>
                  <p className="event-meta">{ev.day}, {ev.date}</p>
                  <p className="event-line">
                    <Clock size={18} aria-hidden="true" /> {ev.time}
                  </p>
                  <p className="event-line">
                    <MapPin size={18} aria-hidden="true" /> {venue.name}, {venue.city}
                  </p>
                  <a
                    className="text-link"
                    href={mapsDirectionsUrl(venue.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions
                  </a>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
