import { useContent } from '../lib/content.jsx'

export default function Footer() {
  const { person } = useContent()
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>© {new Date().getFullYear()} {person.name}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
