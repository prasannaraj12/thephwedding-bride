/**
 * The two wedding celebrations on the bride's side (27th & 28th January): the single source for the calendar, the event
 * panel and the date buttons. Everything shown (highlighted cells, weekday, month
 * names, labels, directions links) is worked out from these entries.
 *
 * `time` is the wording guests see. `startsAt` / `endsAt` are the same times (24h, India)
 * for saved calendar entries; celebrations without a set end use `holdUntil`, which only
 * decides how much of the evening the saved entry blocks out.
 *
 * `date` is YYYY-MM-DD. `art` picks the illustration: 'pavilion' | 'mandap' | 'lamps'.
 */
const directionsTo = (place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

export const SPECIAL_DAYS = [
  {
    id: 'pre-wedding-reception',
    date: '2027-01-27',
    title: 'Pre-Wedding Reception',
    time: '6:30 PM onwards',
    startsAt: '18:30',
    holdUntil: '22:00',
    venue: 'Shri Umadri Mahal',
    locality: 'Chennai',
    place: 'Chennai, Tamil Nadu', // shown on the event card
    description: 'An evening of celebrations, music, dance, and joyful moments with family and friends.',
    directionsUrl: directionsTo('Shri Umadri Mahal, Chennai'),
    art: 'pavilion'
  },
  {
    id: 'wedding-ceremony',
    date: '2027-01-28',
    title: 'Wedding Ceremony',
    time: '9:00 AM – 10:30 AM',
    startsAt: '09:00',
    endsAt: '10:30',
    venue: 'Shri Umadri Mahal',
    locality: 'Chennai',
    place: 'Chennai, Tamil Nadu', // shown on the event card
    description: 'The wedding ceremony, followed by a traditional South Indian feast.',
    directionsUrl: directionsTo('Shri Umadri Mahal, Chennai'),
    art: 'mandap'
  }
];
