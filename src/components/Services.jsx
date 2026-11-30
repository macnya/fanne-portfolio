import { useContent } from '../lib/content.jsx'

export default function Services() {
  const { disciplines } = useContent()
  return (
    <section className="services" id="services">
      <div className="wrap">
        <h2 className="section-title">What I do</h2>
        <div className="services__grid">
          {disciplines.map((d) => (
            <div className="discipline" key={d.id}>
              <h3 className="discipline__title">{d.title}</h3>
              <p className="discipline__blurb">{d.blurb}</p>
              <dl>
                {d.services.map((s) => (
                  <div className="service" key={s.name}>
                    <dt>{s.name}</dt>
                    <dd>{s.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
