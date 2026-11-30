import { useContent } from '../lib/content.jsx'

export default function Hero() {
  const { hero, person } = useContent()
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <h1 className="hero__headline">{hero.headline}</h1>
        <p className="hero__intro">{hero.intro}</p>
        <div className="actions">
          <a className="btn btn--yellow" href="#work">See my work</a>
          <a className="btn btn--line" href="#contact">Start a project</a>
        </div>
      </div>

      <div className="hero__photo">
        <img src={hero.image} alt={`${person.name} holding a video camera`} width="800" height="1200" />
      </div>

      {/* The broadcast-style name caption: the page's one signature moment */}
      <div className="lowerthird" aria-hidden="true">
        <div className="lowerthird__name">{person.name}</div>
        <div className="lowerthird__role">
          <span>{person.role}</span>
          <span className="lowerthird__place">{person.location}</span>
        </div>
      </div>
    </section>
  )
}
