import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import ProductCarousel from './components/ProductCarousel'
import Payments from './components/Payments'
import Location from './components/Location' // 1. Descomentamos la importación

function App() {
  return (
    <main className="bg-coffee-900 min-h-screen text-white font-sans selection:bg-coffee-500 selection:text-coffee-900">
      <Hero />
      <AboutMe />
      <ProductCarousel />
      <Payments /> 
      <Location /> {/* 2. Añadimos el componente al render */}
    </main>
  )
}

export default App