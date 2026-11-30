import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

const fmt = new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short' })

export default function Messages() {
  const [messages, setMessages] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    if (error) setError(`Couldn't load messages: ${error.message}`)
    else setMessages(data)
  }
  useEffect(() => { load() }, [])

  async function remove(m) {
    if (!window.confirm(`Delete the message from ${m.name}? This can't be undone.`)) return
    const { error } = await supabase.from('messages').delete().eq('id', m.id)
    if (error) return setError(`Not deleted: ${error.message}`)
    setMessages((list) => list.filter((x) => x.id !== m.id))
  }

  return (
    <>
      <header className="a-head">
        <div>
          <h1>Messages</h1>
          <p className="a-help">Enquiries sent through the contact form, newest first.</p>
        </div>
        <button className="a-btn a-btn--ghost" onClick={load}>Refresh</button>
      </header>
      {error && <p className="a-error">{error}</p>}
      {!messages && !error && <p>Loading…</p>}
      {messages?.length === 0 && <p className="list__empty">No messages yet. They appear here when someone uses the contact form.</p>}
      <ul className="msgs">
        {messages?.map((m) => (
          <li key={m.id} className="msg">
            <div className="msg__head">
              <div>
                <p className="msg__name">{m.name}</p>
                <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.topic || 'your enquiry'))}`}>{m.email}</a>
              </div>
              <div className="msg__meta">
                {m.topic && <span className="msg__topic">{m.topic}</span>}
                <time dateTime={m.created_at}>{fmt.format(new Date(m.created_at))}</time>
              </div>
            </div>
            <p className="msg__body">{m.message}</p>
            <div className="msg__actions">
              <a className="a-btn a-btn--ghost" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.topic || 'your enquiry'))}`}>Reply by email</a>
              <button className="a-link danger" onClick={() => remove(m)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
