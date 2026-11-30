import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Statement from './components/Statement.jsx'
import Services from './components/Services.jsx'
import Work from './components/Work.jsx'
import Column from './components/Column.jsx'
import Career from './components/Career.jsx'
import Clients from './components/Clients.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { ContentProvider } from './lib/content.jsx'

export default function App() {
  return (
    <ContentProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Services />
        <Work />
        <Column />
        <Career />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </ContentProvider>
  )
}
