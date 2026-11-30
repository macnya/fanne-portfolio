import { useId, useState } from 'react'
import { supabase, IMAGE_BUCKET } from '../lib/supabase.js'

// The admin lives at /admin/, so built-in images ("images/x.jpg") sit one folder up.
export const previewSrc = (v) => (!v ? '' : /^(https?:|data:|\/)/.test(v) ? v : `../${v}`)

export function Field({ field, value, onChange, content }) {
  const id = useId()
  const label = <label className="f-label" htmlFor={id}>{field.label}</label>

  switch (field.type) {
    case 'textarea':
      return (
        <div className="f">
          {label}
          <textarea id={id} rows={field.rows || 4} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
        </div>
      )
    case 'select': {
      const options = typeof field.options === 'function' ? field.options(content) : field.options
      return (
        <div className="f">
          {label}
          <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      )
    }
    case 'image':
      return <ImageField id={id} field={field} value={value} onChange={onChange} />
    case 'tags':
      return <TagsField id={id} field={field} value={value || []} onChange={onChange} />
    case 'list':
      return (
        <div className="f">
          <p className="f-label">{field.label}</p>
          <ListEditor config={field} items={value || []} onChange={onChange} content={content} nested />
        </div>
      )
    default:
      return (
        <div className="f">
          {label}
          <input id={id} type="text" value={value ?? ''} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
        </div>
      )
  }
}

export function FieldGroup({ fields, value, onChange, content }) {
  return fields.map((f) => (
    <Field
      key={f.name}
      field={f}
      value={value?.[f.name]}
      content={content}
      onChange={(v) => onChange({ ...value, [f.name]: v })}
    />
  ))
}

export function ListEditor({ config, items, onChange, content, nested = false }) {
  const [openIndex, setOpenIndex] = useState(nested ? -1 : null)

  const update = (i, v) => onChange(items.map((it, j) => (j === i ? v : it)))
  const move = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= items.length) return
    const next = [...items]
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
    setOpenIndex(j)
  }
  const remove = (i) => {
    const name = config.title(items[i])
    if (!window.confirm(`Remove “${name}”? This takes effect when you save.`)) return
    onChange(items.filter((_, j) => j !== i))
    setOpenIndex(null)
  }
  const add = () => {
    onChange([...items, config.newItem()])
    setOpenIndex(items.length)
  }

  return (
    <div className={`list ${nested ? 'list--nested' : ''}`}>
      {items.length === 0 && <p className="list__empty">Nothing here yet. Add the first {config.itemName}.</p>}
      {items.map((item, i) => {
        const open = openIndex === i
        const thumb = config.thumb?.(item)
        return (
          <div className={`item ${open ? 'is-open' : ''}`} key={i}>
            <div className="item__bar">
              <button type="button" className="item__toggle" aria-expanded={open} onClick={() => setOpenIndex(open ? null : i)}>
                {thumb ? <img src={previewSrc(thumb)} alt="" /> : null}
                <span>{config.title(item)}</span>
              </button>
              <div className="item__tools">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">Up</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down">Down</button>
                <button type="button" className="danger" onClick={() => remove(i)}>Remove</button>
              </div>
            </div>
            {open && (
              <div className="item__body">
                <FieldGroup fields={config.fields} value={item} onChange={(v) => update(i, v)} content={content} />
              </div>
            )}
          </div>
        )
      })}
      <button type="button" className="a-btn a-btn--ghost" onClick={add}>Add {config.itemName}</button>
    </div>
  )
}

function TagsField({ id, field, value, onChange }) {
  const [draft, setDraft] = useState('')
  const addDraft = () => {
    const t = draft.trim()
    if (t && !value.includes(t)) onChange([...value, t])
    setDraft('')
  }
  return (
    <div className="f">
      {field.label && <label className="f-label" htmlFor={id}>{field.label}</label>}
      <ul className="tags">
        {value.map((t) => (
          <li key={t}>
            {t}
            <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}>×</button>
          </li>
        ))}
      </ul>
      <div className="tags__add">
        <input
          id={id}
          value={draft}
          placeholder="Type and press Enter"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addDraft() } }}
        />
        <button type="button" className="a-btn a-btn--ghost" onClick={addDraft}>Add</button>
      </div>
    </div>
  )
}

// Shrinks photos before upload so the site stays fast.
async function resizeImage(file, maxSize = 1600) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') return file
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.82))
  return blob || file
}

function ImageField({ id, field, value, onChange }) {
  const [state, setState] = useState({ busy: false, error: '' })

  async function upload(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setState({ busy: true, error: '' })
    try {
      const body = await resizeImage(file)
      const base = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'image'
      const ext = body.type === 'image/jpeg' ? 'jpg' : file.name.split('.').pop().toLowerCase()
      const path = `uploads/${Date.now()}-${base}.${ext}`
      const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, body, { contentType: body.type, upsert: false })
      if (error) throw error
      const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path)
      onChange(data.publicUrl)
      setState({ busy: false, error: '' })
    } catch (err) {
      setState({ busy: false, error: `Upload failed: ${err.message}. Check you are signed in and the "${IMAGE_BUCKET}" storage bucket exists.` })
    }
  }

  return (
    <div className="f">
      <label className="f-label" htmlFor={id}>{field.label}</label>
      <div className="img-field">
        <div className="img-field__preview">
          {value ? <img src={previewSrc(value)} alt="" /> : <span>No image</span>}
        </div>
        <div className="img-field__actions">
          <label className="a-btn a-btn--ghost file-btn">
            {state.busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
            <input id={id} type="file" accept="image/*" onChange={upload} disabled={state.busy} />
          </label>
          {value && <p className="img-field__path" title={value}>{value.split('/').pop()}</p>}
          {state.error && <p className="a-error" role="alert">{state.error}</p>}
        </div>
      </div>
    </div>
  )
}
