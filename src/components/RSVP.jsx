import { useState } from 'react'
import { Send, MessageCircle, Phone } from 'lucide-react'
import { wedding, whatsappUrl, isPlaceholder } from '../data/wedding.js'
import { SectionTitle } from './Ornaments.jsx'

const initial = { name: '', phone: '', guests: '1', attending: '' }

export default function RSVP() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const { rsvp, groom, bride, host } = wedding

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name.'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10) er.phone = 'Please enter a valid phone number.'
    if (!form.attending) er.attending = 'Please choose an option.'
    return er
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return

    const yes = form.attending === 'yes'
    const msg =
      `\u{1F64F} RSVP — Wedding of ${groom.name} & ${bride.name}\n\n` +
      `Name: ${form.name.trim()}\n` +
      `Phone: ${form.phone.trim()}\n` +
      `Attendance: ${yes ? 'Yes, will attend' : 'Sorry, unable to attend'}\n` +
      (yes ? `Number of guests: ${form.guests}\n` : '') +
      `\n${yes ? 'Looking forward to the celebration!' : 'Sending our blessings to the couple.'}`

    window.open(whatsappUrl(msg, rsvp.whatsappNumber), '_blank')
    setSent(true)
  }

  const quickMsg =
    `\u{1F64F} Namaskaram, I would like to confirm my attendance for the wedding of ` +
    `${groom.name} & ${bride.name}.\n\nName:\nNumber of guests:`

  const hasPhone = !isPlaceholder(host.phone) && host.phone.replace(/\D/g, '').length >= 10

  return (
    <section id="rsvp" className="section section-alt">
      <div className="container narrow">
        <SectionTitle eyebrow="Kindly Respond" title="RSVP" />
        <p className="section-intro">
          Kindly let us know whether you will be able to join us, by <strong>{rsvp.deadline}</strong>.
          Your reply will be sent to us on WhatsApp.
        </p>

        <form className="rsvp-form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="rsvp-name">Your Name</label>
            <input
              id="rsvp-name" name="name" type="text" autoComplete="name"
              value={form.name} onChange={update}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined}
            />
            {errors.name && <p className="error" id="err-name">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="rsvp-phone">Phone Number</label>
            <input
              id="rsvp-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel"
              value={form.phone} onChange={update}
              aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined}
            />
            {errors.phone && <p className="error" id="err-phone">{errors.phone}</p>}
          </div>

          <fieldset className="field">
            <legend>Will you attend?</legend>
            <div className="choice-row">
              <label className={`choice ${form.attending === 'yes' ? 'is-checked' : ''}`}>
                <input type="radio" name="attending" value="yes" checked={form.attending === 'yes'} onChange={update} />
                Yes, I will attend
              </label>
              <label className={`choice ${form.attending === 'no' ? 'is-checked' : ''}`}>
                <input type="radio" name="attending" value="no" checked={form.attending === 'no'} onChange={update} />
                Sorry, I cannot attend
              </label>
            </div>
            {errors.attending && <p className="error">{errors.attending}</p>}
          </fieldset>

          {form.attending !== 'no' && (
            <div className="field">
              <label htmlFor="rsvp-guests">Number of Guests (including you)</label>
              <select id="rsvp-guests" name="guests" value={form.guests} onChange={update}>
                {Array.from({ length: rsvp.maxGuests }, (_, i) => String(i + 1)).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-block">
            <Send size={18} aria-hidden="true" /> Send RSVP via WhatsApp
          </button>

          {sent && (
            <p className="success" role="status">
              Thank you! WhatsApp has opened with your reply — please press <strong>Send</strong> there.
            </p>
          )}
        </form>

        <div className="rsvp-alt">
          <p>Prefer to reply directly?</p>
          <div className="rsvp-alt-actions">
            <a
              className="btn btn-outline"
              href={whatsappUrl(quickMsg, rsvp.whatsappNumber)}
              target="_blank" rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" /> RSVP on WhatsApp
            </a>
            {hasPhone && (
              <a className="btn btn-outline" href={`tel:${host.phone.replace(/[^\d+]/g, '')}`}>
                <Phone size={18} aria-hidden="true" /> Call {host.father}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
