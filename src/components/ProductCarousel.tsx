import { motion } from 'framer-motion';
import { useState } from 'react';
import { ShoppingBag, Star } from 'lucide-react';

// 1. Importamos las imágenes locales desde la carpeta assets
import imgCafe1 from '../assets/imgCafe1.jpg'; 
import imgCafe2 from '../assets/imgCafe2.jpg';
import imgCafe3 from '../assets/imgCafe3.jpg';
import imgCafe4 from '../assets/imgCafe4.jpg';
import imgCafe5 from '../assets/imgCafe5.jpg';

// Definimos la estructura de datos (TypeScript) para evitar errores de compilación
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  imageUrl: string;
}

// 2. Actualizamos el array para usar las variables de las imágenes importadas
const products: Product[] = [
  {
    id: 1,
    name: 'Granos del Valle Profundo',
    description: 'Aromas a chocolate amargo y frutos rojos, tueste medio.',
    price: 45.90,
    rating: 5,
    imageUrl: imgCafe1, 
  },
  {
    id: 2,
    name: 'Mezcla Maestra Barista',
    description: 'Cuerpo denso, notas dulces de caramelo y vainilla, ideal espresso.',
    price: 52.00,
    rating: 4.8,
    imageUrl: imgCafe2, 
  },
  {
    id: 3,
    name: 'Kit de Especialidad (Inicio)',
    description: 'Prensa francesa, molino manual y 250g de café seleccionado.',
    price: 125.50,
    rating: 5,
    imageUrl: imgCafe3, 
  },
  {
    id: 4,
    name: 'Granos del Valle Profundo (Tostado)',
    description: 'Variante tueste oscuro con mayor intensidad y cuerpo.',
    price: 49.90,
    rating: 4.9,
    imageUrl: imgCafe4, 
  },
  {
    id: 5,
    name: 'Cafe del Valle Profundo (Torrado)',
    description: 'Variante tueste oscuro con mayor intensidad y cuerpo.',
    price: 49.90,
    rating: 4.9,
    imageUrl: imgCafe5, 
  },
];

// Le indicamos a React que "product" sigue la estructura de la interfaz "Product"
const ProductCard = ({ product }: { product: Product }) => (
  <motion.div
    className="bg-coffee-800 rounded-3xl p-6 flex flex-col gap-4 group relative overflow-hidden shadow-xl"
    whileHover={{ y: -10, scale: 1.02 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
  >
    {/* Efecto Glassmorphism al hover */}
    <div className="absolute inset-0 bg-coffee-900/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
    
    <div className="aspect-square w-full rounded-2xl overflow-hidden bg-coffee-900/50 flex items-center justify-center p-2">
      <img src={product.imageUrl} alt={product.name} className="max-h-full max-w-full object-contain drop-shadow-lg" />
    </div>
    
    <div className="flex-grow space-y-3 mt-2">
      <h4 className="text-2xl font-serif font-bold text-white leading-tight">{product.name}</h4>
      <p className="text-gray-300 font-light leading-relaxed text-sm h-16 line-clamp-3">{product.description}</p>
    </div>

    {/* Contenedor de Precio y Estrellas con padding inferior para dar espacio al botón */}
    <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-coffee-900/50 pb-16">
      <span className="text-3xl font-bold font-serif text-coffee-500">${product.price.toFixed(2)}</span>
      
      <div className="flex items-center gap-2">
        <div className="flex text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
          ))}
        </div>
        <span className="text-sm font-light text-gray-400">({product.rating.toFixed(1)})</span>
      </div>
    </div>

    {/* Botón de la Bolsa de Compras Centrado Abajo */}
    <motion.button 
      className="absolute bottom-6 left-1/2 -translate-x-1/2 p-4 rounded-full bg-coffee-500 text-coffee-900 shadow-lg group-hover:bg-white group-hover:text-coffee-900 transition-colors z-10"
      whileTap={{ scale: 0.9 }}
    >
      <ShoppingBag size={24} strokeWidth={2.5} />
    </motion.button>
  </motion.div>
);

export default function ProductCarousel() {
  const [dragActive, setDragActive] = useState(false);

  return (
    <section className="py-32 px-6 md:px-12 bg-coffee-900 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Título de la sección */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-4 justify-center">
            <div className="h-[1px] w-12 bg-coffee-500"></div>
            <h2 className="text-sm tracking-[0.3em] text-coffee-500 uppercase font-semibold">Nuestra Colección</h2>
            <div className="h-[1px] w-12 bg-coffee-500"></div>
          </div>
          <h3 className="text-5xl md:text-6xl font-serif font-bold text-white leading-tight">
            Descubre la esencia de cada grano.
          </h3>
          <p className="text-gray-300 font-light leading-relaxed text-lg">
            Nuestros lotes de café de especialidad son cuidadosamente seleccionados y tostados con precisión para revelar sus perfiles de sabor únicos. Una experiencia sensorial inigualable.
          </p>
        </motion.div>

        {/* --- EL CARRUSEL INTERACTIVO CON SWIPE --- */}
        <motion.div
          className={`relative cursor-grab ${dragActive ? 'cursor-grabbing' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div
            className="flex gap-10 items-start p-10 -m-10"
            drag="x"
            dragConstraints={{ left: -1400, right: 0 }}
            onDragStart={() => setDragActive(true)}
            onDragEnd={() => setDragActive(false)}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            {products.map((product) => (
              <div key={product.id} className="min-w-[350px] md:min-w-[420px] max-w-[450px]">
                <ProductCard product={product} />
              </div>
            ))}
            
            <div className="min-w-[50px]"></div> 
          </motion.div>

          {/* Sombra de desvanecimiento a la derecha */}
          <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-coffee-900 to-transparent pointer-events-none z-10"></div>
          {/* Sombra de desvanecimiento a la izquierda */}
          <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-coffee-900 to-transparent pointer-events-none z-10"></div>
        </motion.div>
        
        {/* Botón ver más */}
        <div className="text-center mt-16">
          <button className="border border-coffee-500 text-coffee-500 hover:bg-coffee-500 hover:text-coffee-900 transition-all duration-300 px-10 py-4 text-sm tracking-[0.2em] uppercase font-semibold">
            Ver Catálogo Completo
          </button>
        </div>

      </div>
    </section>
  );
}