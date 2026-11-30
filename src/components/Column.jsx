import { useContent } from '../lib/content.jsx'

export default function Column() {
  const { column } = useContent()
  return (
    <section className="column">
      <div className="wrap column__grid">
        <img className="column__img" src={column.image} alt="Clippings of the Mum in the Mix column" loading="lazy" />
        <div className="column__text">
          <p className="column__meta">{column.publication}, {column.years}</p>
          <h2 className="column__title">{column.title}</h2>
          <p className="column__body">{column.text}</p>
        </div>
      </div>
    </section>
  )
}
