import { Navigation, MapPin } from 'lucide-react'
import { wedding, getVenue, mapsDirectionsUrl, mapsSearchUrl, mapsEmbedUrl } from '../data/wedding.js'
import { SectionTitle, Value } from './Ornaments.jsx'

export default function Location() {
  const mainId = wedding.ceremony.venueId
  const main = getVenue(mainId)
  // Other venues used by events (e.g. reception), shown as smaller cards
  const otherIds = [...new Set(wedding.events.map((e) => e.venueId))].filter((id) => id !== mainId)

  return (
    <section id="venue" className="section">
      <div className="container">
        <SectionTitle eyebrow="How to Reach" title="Venue" />

        <div className="venue-main">
          <div className="venue-info">
            <p className="label">Wedding Venue</p>
            <h3>{main.name}</h3>
            <p className="venue-address">
              <MapPin size={18} aria-hidden="true" />
              <span>
                <Value>{main.address}</Value>
                <br />
                {main.city}
              </span>
            </p>
            <div className="venue-actions">
              <a
                className="btn"
                href={mapsDirectionsUrl(main.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={18} aria-hidden="true" /> Get Directions
              </a>
              <a
                className="btn btn-outline"
                href={mapsSearchUrl(main.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              title={`Map showing ${main.name}`}
              src={mapsEmbedUrl(main.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {otherIds.map((id) => {
          const v = getVenue(id)
          const evs = wedding.events.filter((e) => e.venueId === id).map((e) => e.name)
          return (
            <div key={id} className="venue-other">
              <div>
                <p className="label">{evs.join(' & ')} Venue</p>
                <h3>{v.name}</h3>
                <p className="venue-address">
                  <MapPin size={18} aria-hidden="true" />
                  <span>
                    <Value>{v.address}</Value>
                    <br />
                    {v.city}
                  </span>
                </p>
              </div>
              <a
                className="btn btn-outline"
                href={mapsDirectionsUrl(v.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={18} aria-hidden="true" /> Get Directions
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}
