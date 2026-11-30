import { useContent } from '../lib/content.jsx'

export default function Statement() {
  const { statement } = useContent()
  return (
    <section className="statement">
      <div className="wrap">
        <p>{statement}</p>
      </div>
    </section>
  )
}
