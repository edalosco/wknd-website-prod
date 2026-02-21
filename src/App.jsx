import Hero from './components/Hero'
import Services from './components/Services'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-wknd-cream text-wknd-teal-dark antialiased">
      <Hero />
      <Services />
      <Contact />
    </div>
  )
}
