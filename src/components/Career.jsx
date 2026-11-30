import { useContent } from '../lib/content.jsx'

export default function Career() {
  const { career, education, tools } = useContent()
  return (
    <section className="career" id="career">
      <div className="wrap career__grid">
        <div>
          <h2 className="section-title">Career</h2>
          <ol className="timeline">
            {career.map((c) => (
              <li key={c.role}>
                <p className="timeline__when">{c.when}</p>
                <div>
                  <h3>{c.role}</h3>
                  <p className="timeline__org">{c.org}</p>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="career__side">
          <h2 className="section-title section-title--small">Education</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
                <p className="edu__when">{e.when}</p>
              </li>
            ))}
          </ul>
          <h2 className="section-title section-title--small">Tools</h2>
          <p className="tools">{tools.join(', ')}</p>
        </aside>
      </div>
    </section>
  )
}
