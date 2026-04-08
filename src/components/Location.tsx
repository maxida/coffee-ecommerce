import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section className="relative py-32 bg-coffee-900 border-t border-coffee-800/50">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4 justify-center">
            <div className="h-[1px] w-12 bg-coffee-500"></div>
            <h2 className="text-sm tracking-[0.3em] text-coffee-500 uppercase font-semibold">Nuestra Casa</h2>
            <div className="h-[1px] w-12 bg-coffee-500"></div>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">
            Te esperamos.
          </h3>
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-0">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-coffee-800/50"
        >
          {/* Capa de protección para evitar scroll accidental del mapa */}
          <div className="absolute inset-0 bg-transparent z-10 pointer-events-none"></div>
          
          {/* Iframe de Google Maps centrado en San Miguel de Tucumán */}
          {/* El filtro 'invert(90%) hue-rotate(180deg) contrast(80%)' le da el estilo oscuro */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113945.18341662922!2d-65.29749504780516!3d-26.832810842777174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94223792d6c56903%3A0xf88d5b71bf1b0c03!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n!5e0!3m2!1ses-419!2sar!4v1712595000000!5m2!1ses-419!2sar" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(80%)' }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación San Miguel de Tucumán"
          ></iframe>
        </motion.div>

        {/* Tarjeta Flotante de Contacto */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:absolute -bottom-16 lg:bottom-16 left-6 lg:left-24 right-6 lg:right-auto bg-coffee-800/90 backdrop-blur-md border border-coffee-700/50 p-8 lg:p-10 rounded-2xl shadow-2xl z-20"
        >
          <div className="space-y-6">
            <h4 className="text-2xl font-serif font-bold text-white border-b border-coffee-700/50 pb-4">
              Boutique Tucumán
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-gray-300">
                <MapPin className="text-coffee-500 mt-1 flex-shrink-0" size={20} />
                <p className="font-light">San Martín 1234, Barrio Norte<br/>San Miguel de Tucumán, T4000</p>
              </div>
              
              <div className="flex items-center gap-4 text-gray-300">
                <Clock className="text-coffee-500 flex-shrink-0" size={20} />
                <p className="font-light">Lun a Sáb: 08:00 - 20:00</p>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <Phone className="text-coffee-500 flex-shrink-0" size={20} />
                <p className="font-light">+54 381 123-4567</p>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <Mail className="text-coffee-500 flex-shrink-0" size={20} />
                <p className="font-light">hola@experienciapremium.com</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}