import { useState } from 'react'
import { useContent } from '../lib/content.jsx'

import { supabase, supabaseReady } from '../lib/supabase.js'

export default function Contact() {
  const { contact, person } = useContent()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    // Bots fill in the hidden "website" field; people don't.
    if (data.website) return

    const payload = {
      name: data.name.trim(),
      email: data.email.trim(),
      topic: data.topic,
      message: data.message.trim(),
    }

    // Without Supabase set up, open the visitor's email app with the message filled in.
    if (!supabaseReady) {
      const body = `${payload.message}\n\n${payload.name}\n${payload.email}`
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(payload.topic + ' enquiry')}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    setError('')
    try {
      const { error: insertError } = await supabase.from('messages').insert(payload)
      if (insertError) throw insertError
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
      setError(`Your message wasn't sent. Check your connection and try again, or email ${person.email}.`)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact__grid">
        <div>
          <h2 className="contact__headline">{contact.headline}</h2>
          <p className="contact__text">{contact.text}</p>

          {status === 'sent' ? (
            <div className="form-done" role="status">
              <h3>Message sent</h3>
              <p>Thank you. I'll reply to the email address you gave.</p>
              <button className="btn btn--line-dark" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <div className="form__row">
                <label>
                  Your name
                  <input name="name" required maxLength={120} autoComplete="name" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required maxLength={200} autoComplete="email" />
                </label>
              </div>
              <label>
                What do you need?
                <select name="topic" defaultValue={contact.topics[0]}>
                  {contact.topics.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows="5" required maxLength={5000} />
              </label>
              <label className="sr-only" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              {status === 'error' && <p className="form__error" role="alert">{error}</p>}
              <button className="btn btn--plum" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>

        <aside className="contact__side">
          <img src={contact.image} alt={`Portrait of ${person.shortName}`} loading="lazy" />
          <dl className="contact__details">
            <div><dt>Phone and WhatsApp</dt><dd><a href={`tel:${person.phoneLink}`}>{person.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={person.linkedin} target="_blank" rel="noopener noreferrer">fanne-mwambi</a></dd></div>
          </dl>
          <a
            className="btn btn--yellow"
            href={`https://wa.me/${person.whatsapp}?text=${encodeURIComponent('Hi Fanne, I saw your portfolio and would like to discuss a project.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp
          </a>
        </aside>
      </div>
    </section>
  )
}
