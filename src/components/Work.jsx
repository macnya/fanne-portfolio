import { useEffect, useRef, useState } from 'react'
import { useContent } from '../lib/content.jsx'
import { youtubeId, youtubeThumb, youtubeEmbed } from '../lib/youtube.js'

export default function Work() {
  const { work, disciplines, person } = useContent()
  const filters = [{ id: 'all', title: 'All' }, ...disciplines.map(({ id, title }) => ({ id, title }))]
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)
  const dialogRef = useRef(null)

  const shown = filter === 'all' ? work : work.filter((w) => w.type === filter)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (active && !d.open) d.showModal()
    if (!active && d.open) d.close()
  }, [active])

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="work__head">
          <h2 className="section-title">Selected work</h2>
          <div className="filters" role="group" aria-label="Filter work">
            {filters.map((f) => (
              <button
                key={f.id}
                className="filter"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.title}
              </button>
            ))}
          </div>
        </div>

        <ul className="gallery">
          {shown.map((w) => {
            const vid = youtubeId(w.video)
            const thumb = w.image || (vid ? youtubeThumb(vid) : '')
            return (
              <li key={w.title + (w.image || w.video)} className={`piece ${w.size ? `piece--${w.size}` : ''} ${vid ? 'piece--video' : ''}`}>
                <button className="piece__open" onClick={() => setActive({ ...w, vid })}>
                  <img src={thumb} alt="" loading="lazy" style={w.focus ? { '--focus': w.focus } : undefined} />
                  {vid && <span className="piece__play" aria-hidden="true" />}
                  <span className="sr-only">{vid ? `Play ${w.title}` : `Enlarge ${w.title}`}</span>
                </button>
                <div className="piece__caption">
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="library">
          <p>Videos, narration samples and more designs are in my media library on Google Drive.</p>
          <a className="btn btn--yellow" href={person.mediaLibrary} target="_blank" rel="noopener noreferrer">
            Open the media library
          </a>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && setActive(null)}
      >
        {active && (
          <figure>
            {active.vid ? (
              <div className="lightbox__video">
                <iframe
                  src={youtubeEmbed(active.vid)}
                  title={active.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <img src={active.image} alt={active.title} />
            )}
            <figcaption>
              <strong>{active.title}</strong> {active.text}
            </figcaption>
            <button className="lightbox__close" onClick={() => setActive(null)}>Close</button>
          </figure>
        )}
      </dialog>
    </section>
  )
}
