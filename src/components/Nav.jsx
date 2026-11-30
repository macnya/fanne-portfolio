import { useEffect, useState } from 'react'
import { useContent } from '../lib/content.jsx'

const links = [
  ['#services', 'Services'],
  ['#work', 'Work'],
  ['#career', 'Career'],
  ['#contact', 'Contact'],
]

export default function Nav() {
  const { person } = useContent()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          {person.shortName}
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav-links" className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn--yellow" href="#contact" onClick={() => setOpen(false)}>Hire Fanne</a>
        </nav>
      </div>
    </header>
  )
}
