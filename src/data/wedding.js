/*
 * ============================================================
 *  ALL WEDDING INFORMATION LIVES IN THIS ONE FILE.
 *  Edit the values below — no component code needs to change.
 *
 *  Anything written inside [square brackets] is a PLACEHOLDER.
 *  It is shown highlighted on the website until you replace it.
 *
 *  Details already filled in were taken from the existing
 *  wedding website (prithvilabs.github.io/wedding-invitation-).
 * ============================================================
 */

export const wedding = {
  // ---------- The couple ----------
  groom: {
    name: 'Prithvi Raj',
  },
  bride: {
    name: 'Harshini',
    // Shown under the bride's name in the invitation
    parents: 'Mr. M. Muthukumar & Mrs. Subashini',
  },

  // ---------- The host (groom's father) ----------
  host: {
    father: 'Mr. G. Venkatesan',
    mother: 'Mrs. Thenmozhi',
    // Used in "Cordially invited by, ___ & Family"
    signature: 'G. Venkatesan',
    // Contact number for guests (shown as a "Call" button).
    // Use the full number with country code, e.g. '+91 98765 43210'.
    phone: '+91 97895 91392',
  },

  // ---------- Main wedding ----------
  ceremony: {
    title: 'Wedding Ceremony',
    day: 'Thursday',
    date: '28 January 2027',
    time: '9:00 AM – 10:30 AM',
    venueId: 'umadri',
  },

  // ---------- Venues (referenced by id from events) ----------
  venues: {
    umadri: {
      name: 'Shri Umadri Mahal',
      city: 'Chennai, Tamil Nadu',
      address: '[Full street address of Shri Umadri Mahal, Chennai – PIN]',
      // Text used for Google Maps search + embedded map
      mapQuery: 'Shri Umadri Mahal, Chennai',
    },
    anand: {
      name: 'Anand Grand Palace',
      city: 'Hosur, Tamil Nadu',
      address: '[Full street address of Anand Grand Palace, Hosur – PIN]',
      mapQuery: 'Anand Grand Palace, Hosur, Tamil Nadu',
    },
  },

  // ---------- All events (in order) ----------
  events: [
    {
      name: 'Pre-Wedding Reception',
      day: 'Wednesday',
      date: '27 January 2027',
      time: '6:30 PM onwards',
      venueId: 'umadri',
    },
    {
      name: 'Wedding Ceremony',
      day: 'Thursday',
      date: '28 January 2027',
      time: '9:00 AM – 10:30 AM',
      venueId: 'umadri',
      highlight: true,
    },
    {
      name: 'Post-Wedding Reception',
      day: 'Sunday',
      date: '7 February 2027',
      time: '6:00 PM onwards',
      venueId: 'anand',
    },
  ],

  // ---------- Families ----------
  groomFamily: {
    label: 'Groom’s Family',
    person: 'Prithvi Raj',
    relation: 'Son of',
    parents: ['Mr. G. Venkatesan', 'Mrs. Thenmozhi'],
    siblingRelation: 'Brother of',
    siblings: ['Jayavarshan'],
    place: 'Hosur, Tamil Nadu',
  },
  brideFamily: {
    label: 'Bride’s Family',
    person: 'Harshini',
    relation: 'Daughter of',
    parents: ['Mr. M. Muthukumar', 'Mrs. Subashini'],
    siblingRelation: 'Sister of',
    siblings: ['Tarun Kumar'],
    place: 'Chennai, Tamil Nadu',
  },

  // ---------- RSVP ----------
  rsvp: {
    deadline: '15 January 2027',
    // WhatsApp number that receives RSVPs: digits only, with country code,
    // no + or spaces. Example: '919876543210'.
    // While empty, WhatsApp opens and the guest chooses whom to send it to.
    whatsappNumber: '919789591392',
    maxGuests: 10,
  },

  // ---------- Sharing ----------
  // Final public address of the website (used in the WhatsApp share message).
  // If left empty, the address of the current page is used automatically.
  siteUrl: '',
}

// Helper: true when a value is still a [placeholder]
export const isPlaceholder = (value) =>
  typeof value === 'string' && value.trim().startsWith('[')

export const getVenue = (id) => wedding.venues[id]

export const mapsSearchUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const mapsDirectionsUrl = (query) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`

export const mapsEmbedUrl = (query) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`

export const getSiteUrl = () => {
  if (wedding.siteUrl) return wedding.siteUrl
  if (typeof window === 'undefined') return ''
  return window.location.origin + window.location.pathname
}

// WhatsApp link: to a specific number if given, otherwise lets the user pick a chat
export const whatsappUrl = (text, number = '') =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`

// The invitation message a guest/father shares on WhatsApp (father's voice)
export const shareMessage = () => {
  const c = wedding.ceremony
  const v = getVenue(c.venueId)
  return (
    `\u{1F64F} Namaskaram,\n\n` +
    `With the blessings of the Almighty, I am delighted to invite you and your family ` +
    `to the wedding of my son *${wedding.groom.name}* with *${wedding.bride.name}*.\n\n` +
    `\u{1F4C5} ${c.day}, ${c.date}\n` +
    `\u{1F552} ${c.time}\n` +
    `\u{1F4CD} ${v.name}, ${v.city}\n\n` +
    `Please view the invitation here:\n${getSiteUrl()}\n\n` +
    `Your presence and blessings will mean a great deal to our family.\n\n` +
    `— ${wedding.host.signature} & Family`
  )
}
