import { motion } from 'framer-motion';

export default function AboutMe() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
      {/* Imagen a la izquierda */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 relative"
      >
        <div className="absolute inset-0 bg-coffee-500 translate-x-4 translate-y-4 rounded-lg -z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?q=80&w=1974&auto=format&fit=crop" 
          alt="Extracción perfecta de espresso" 
          className="rounded-lg shadow-2xl object-cover h-[600px] w-full"
        />
      </motion.div>

      {/* Texto a la derecha */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 space-y-8"
      >
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-coffee-500"></div>
          <h2 className="text-sm tracking-[0.3em] text-coffee-500 uppercase font-semibold">Sobre Mí</h2>
        </div>
        
        <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          Curando los mejores granos para paladares exigentes.
        </h3>
        
        <p className="text-gray-300 font-light leading-relaxed text-lg">
          Mi obsesión siempre ha sido la precisión técnica y la calidad innegociable. Lo que comenzó como una búsqueda del espresso perfecto, se transformó en esta boutique de especialidad.
        </p>
        <p className="text-gray-300 font-light leading-relaxed text-lg">
          Selecciono personalmente cada grano, entendiendo que detrás de cada taza hay física, temperatura y un arte meticuloso. Diseñado para quienes no se conforman con lo estándar y buscan una experiencia superior en cada detalle.
        </p>
      </motion.div>
    </section>
  );
}