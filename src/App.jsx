import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Hero />
      <Services />
      <About />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App
