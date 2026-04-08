import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import ProductCarousel from './components/ProductCarousel' // 1. Descomenta esta línea
import Payments from './components/Payments'
import Location from './components/Location'

function App() {
  return (
    <main className="bg-coffee-900 min-h-screen text-white font-sans selection:bg-coffee-500 selection:text-coffee-900">
      <Hero />
      <AboutMe />
      <ProductCarousel /> {/* 2. Descomenta esta línea */}
      
      {/* Comentamos los que aún no creamos */}
      {/* <Payments /> */}
      {/* <Location /> */}
    </main>
  )
}

export default App