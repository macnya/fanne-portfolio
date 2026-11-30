import { useEffect, useMemo, useState } from 'react'
import { supabase, supabaseReady } from '../lib/supabase.js'
import { loadContent } from '../lib/content.jsx'
import { sections, slugify } from './schema.js'
import { Field, FieldGroup, ListEditor } from './Fields.jsx'
import Messages from './Messages.jsx'

export default function Admin() {
  const [session, setSession] = useState(undefined) // undefined = still checking
  const [recovering, setRecovering] = useState(false)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s)
      if (event === 'PASSWORD_RECOVERY') setRecovering(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  if (!supabaseReady) return <NotConfigured />
  if (session === undefined) return <div className="a-center"><p>Loading…</p></div>
  if (recovering) return <NewPassword onDone={() => setRecovering(false)} />
  if (!session) return <Login />
  return <Editor session={session} />
}

function NotConfigured() {
  return (
    <div className="a-center">
      <div className="a-card">
        <h1>Supabase isn't connected</h1>
        <p>The admin page saves your content in Supabase. To turn it on, add your Project URL and anon key to the <code>.env</code> file, run the SQL in <code>supabase.sql</code>, then build and upload the site again.</p>
        <p>The steps are in <code>README.md</code>.</p>
      </div>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState({ type: '', text: '' })
  const [busy, setBusy] = useState(false)

  async function signIn(e) {
    e.preventDefault()
    setBusy(true)
    setMsg({ type: '', text: '' })
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) setMsg({ type: 'error', text: 'That email and password don’t match. Check them and try again.' })
  }

  async function reset() {
    if (!email) return setMsg({ type: 'error', text: 'Enter your email first, then choose “Forgot password”.' })
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.href.split('#')[0] })
    setMsg(error
      ? { type: 'error', text: error.message }
      : { type: 'ok', text: `If ${email} has an account, a reset link is on its way. Open it on this device.` })
  }

  return (
    <div className="a-center">
      <form className="a-card" onSubmit={signIn}>
        <h1>Edit your website</h1>
        <div className="f">
          <label className="f-label" htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="f">
          <label className="f-label" htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {msg.text && <p className={msg.type === 'error' ? 'a-error' : 'a-ok'} role="status">{msg.text}</p>}
        <button className="a-btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <button type="button" className="a-link" onClick={reset}>Forgot password</button>
      </form>
    </div>
  )
}

function NewPassword({ onDone }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  async function save(e) {
    e.preventDefault()
    const { error } = await supabase.auth.updateUser({ password })
    if (error) return setError(error.message)
    onDone()
  }
  return (
    <div className="a-center">
      <form className="a-card" onSubmit={save}>
        <h1>Choose a new password</h1>
        <div className="f">
          <label className="f-label" htmlFor="np">New password (at least 8 characters)</label>
          <input id="np" type="password" minLength={8} required autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="a-error">{error}</p>}
        <button className="a-btn">Save password</button>
      </form>
    </div>
  )
}

function Editor({ session }) {
  const [content, setContent] = useState(null)
  const [saved, setSaved] = useState(null)
  const [active, setActive] = useState(sections[0].key)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [isAdmin, setIsAdmin] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    loadContent()
      .then((c) => { setContent(c); setSaved(JSON.stringify(c)) })
      .catch((err) => setStatus({ type: 'error', text: `Couldn't load your content: ${err.message}` }))
    supabase.rpc('is_admin').then(({ data, error }) => setIsAdmin(!error && data === true))
  }, [])

  const dirty = useMemo(() => content && JSON.stringify(content) !== saved, [content, saved])

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  async function save() {
    // New service groups need an id so portfolio pieces can be filtered by them.
    const toSave = {
      ...content,
      disciplines: content.disciplines.map((d) => ({ ...d, id: d.id || slugify(d.title) })),
    }
    setStatus({ type: 'busy', text: 'Saving…' })
    const { error } = await supabase
      .from('site_content')
      .upsert({ id: 'main', data: toSave, updated_at: new Date().toISOString() })
    if (error) {
      setStatus({ type: 'error', text: `Not saved: ${error.message}` })
      return
    }
    setContent(toSave)
    setSaved(JSON.stringify(toSave))
    setStatus({ type: 'ok', text: 'Saved. Your website now shows these changes.' })
  }

  function discard() {
    if (!window.confirm('Discard all changes since you last saved?')) return
    setContent(JSON.parse(saved))
    setStatus({ type: '', text: '' })
  }

  const section = sections.find((s) => s.key === active)
  const set = (key, v) => { setContent((c) => ({ ...c, [key]: v })); if (status.type === 'ok') setStatus({ type: '', text: '' }) }

  return (
    <div className="a-shell">
      <aside className={`a-side ${menuOpen ? 'is-open' : ''}`}>
        <div className="a-side__head">
          <a className="a-brand" href="../">{content?.person?.shortName || 'Website'}</a>
          <button className="a-side__toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? 'Close' : 'Sections'}</button>
        </div>
        <nav className="a-nav">
          <p className="a-nav__group">Website content</p>
          {sections.map((s) => (
            <button key={s.key} aria-current={active === s.key} onClick={() => { setActive(s.key); setMenuOpen(false) }}>{s.label}</button>
          ))}
          <p className="a-nav__group">Enquiries</p>
          <button aria-current={active === 'messages'} onClick={() => { setActive('messages'); setMenuOpen(false) }}>Messages</button>
        </nav>
        <div className="a-side__foot">
          <p title={session.user.email}>{session.user.email}</p>
          <a href="../" target="_blank" rel="noopener">View website</a>
          <button className="a-link a-link--light" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
      </aside>

      <main className="a-main">
        {!isAdmin && (
          <p className="a-banner a-banner--error">
            This account can sign in but isn't allowed to change the website, so saving will fail. In Supabase, add it to the admins table (see README).
          </p>
        )}

        {active === 'messages' ? (
          <Messages />
        ) : !content ? (
          <p>{status.text || 'Loading your content…'}</p>
        ) : (
          <>
            <header className="a-head">
              <div>
                <h1>{section.label}</h1>
                {section.help && <p className="a-help">{section.help}</p>}
              </div>
            </header>

            <div className="a-panel">
              {section.single && (
                <Field field={{ ...section.single, label: '' }} value={content[section.key]} onChange={(v) => set(section.key, v)} content={content} />
              )}
              {section.fields && (
                <FieldGroup fields={section.fields} value={content[section.key]} onChange={(v) => set(section.key, v)} content={content} />
              )}
              {section.list && (
                <ListEditor key={section.key} config={section.list} items={content[section.key]} onChange={(v) => set(section.key, v)} content={content} />
              )}
            </div>
          </>
        )}

        {content && active !== 'messages' && (
          <div className="a-savebar" role="region" aria-label="Save changes">
            <p className={`a-savebar__status ${status.type === 'error' ? 'a-error' : ''}`} role="status">
              {status.text || (dirty ? 'You have unsaved changes.' : 'All changes saved.')}
            </p>
            <div className="a-savebar__actions">
              {dirty && <button className="a-btn a-btn--ghost" onClick={discard}>Discard changes</button>}
              <button className="a-btn" onClick={save} disabled={!dirty || status.type === 'busy'}>Save changes</button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
