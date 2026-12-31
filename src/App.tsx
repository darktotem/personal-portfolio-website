import Hero from './features/hero/Hero'
import About from './features/about/About'
import Work from './features/work/Work'
import Stack from './features/stack/Stack'
import Contact from './features/contact/Contact'
import Footer from './features/footer/Footer'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
