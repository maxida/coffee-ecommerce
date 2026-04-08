import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Fondo de alta resolución con Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-coffee-900/80 backdrop-blur-[2px]"></div>
      </div>

      {/* Contenido Animado */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-coffee-500 font-serif italic text-xl md:text-3xl mb-6"
        >
          "El arte del café, destilado en cada gota."
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl font-bold font-serif mb-10 tracking-wider text-white drop-shadow-lg"
        >
          EXPERIENCIA PREMIUM
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <button className="border border-coffee-500 text-coffee-500 hover:bg-coffee-500 hover:text-coffee-900 transition-all duration-300 px-10 py-4 text-sm tracking-[0.2em] uppercase font-semibold">
            Descubrir la Colección
          </button>
        </motion.div>
      </div>
    </section>
  );
}