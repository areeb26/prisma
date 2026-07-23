import { Hero } from './components/Hero'
import { About } from './components/About'
import { Features } from './components/Features'

export default function App() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <About />
      <Features />
      <div id="inquiries" className="sr-only" aria-hidden />
      <div id="collective" className="sr-only" aria-hidden />
      <div id="workshops" className="sr-only" aria-hidden />
    </main>
  )
}
