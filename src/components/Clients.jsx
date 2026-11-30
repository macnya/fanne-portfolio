import { useContent } from '../lib/content.jsx'

export default function Clients() {
  const { clients } = useContent()
  return (
    <section className="clients">
      <div className="wrap">
        <h2 className="section-title section-title--small">Organisations I have worked with</h2>
        <ul className="clients__list">
          {clients.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  )
}
