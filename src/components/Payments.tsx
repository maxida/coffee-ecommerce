import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, QrCode, Smartphone, Wifi, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react'; // Librería que instalamos para el QR real

export default function Payments() {
  const [activeMethod, setActiveMethod] = useState('tarjeta');
  const [isFlipped, setIsFlipped] = useState(false);
  const [posnetStatus, setPosnetStatus] = useState('Esperando conexión...');

  // Datos simulados de la tarjeta
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  // Simulador de conexión Posnet
  const handlePosnetConnect = () => {
    setPosnetStatus('Conectando por Bluetooth...');
    setTimeout(() => setPosnetStatus('Terminal vinculada. Esperando tarjeta...'), 2000);
  };

  return (
    <section className="py-32 px-6 md:px-12 bg-[#15100e] text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Encabezado */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-6 max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center gap-4 justify-center">
            <div className="h-[1px] w-12 bg-coffee-500"></div>
            <h2 className="text-sm tracking-[0.3em] text-coffee-500 uppercase font-semibold">Checkout Seguro</h2>
            <div className="h-[1px] w-12 bg-coffee-500"></div>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            Experiencia Omnicanal
          </h3>
          <p className="text-gray-400 font-light text-lg">
            Integración total para puntos de venta físicos y comercio electrónico.
          </p>
        </motion.div>

        {/* Panel de Pagos */}
        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto bg-coffee-900/50 p-8 rounded-3xl border border-coffee-800/50 shadow-2xl">
          
          {/* Columna Izquierda: Selector de Métodos */}
          <div className="lg:w-1/3 flex flex-col gap-4">
            <h4 className="text-xl font-serif mb-4">Método de Pago</h4>
            
            <button 
              onClick={() => setActiveMethod('tarjeta')}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${activeMethod === 'tarjeta' ? 'border-coffee-500 bg-coffee-800 text-white' : 'border-transparent bg-coffee-900/40 text-gray-400 hover:text-white'}`}
            >
              <CreditCard size={24} className={activeMethod === 'tarjeta' ? 'text-coffee-500' : ''} />
              <span className="font-semibold tracking-wide">Tarjeta de Crédito</span>
            </button>

            <button 
              onClick={() => setActiveMethod('qr')}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${activeMethod === 'qr' ? 'border-coffee-500 bg-coffee-800 text-white' : 'border-transparent bg-coffee-900/40 text-gray-400 hover:text-white'}`}
            >
              <QrCode size={24} className={activeMethod === 'qr' ? 'text-coffee-500' : ''} />
              <span className="font-semibold tracking-wide">Código QR (Dimo/MODO)</span>
            </button>

            <button 
              onClick={() => setActiveMethod('mp')}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${activeMethod === 'mp' ? 'border-[#009EE3] bg-coffee-800 text-white' : 'border-transparent bg-coffee-900/40 text-gray-400 hover:text-white'}`}
            >
              <Smartphone size={24} className={activeMethod === 'mp' ? 'text-[#009EE3]' : ''} />
              <span className="font-semibold tracking-wide">Mercado Pago</span>
            </button>

            <button 
              onClick={() => setActiveMethod('posnet')}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${activeMethod === 'posnet' ? 'border-green-500 bg-coffee-800 text-white' : 'border-transparent bg-coffee-900/40 text-gray-400 hover:text-white'}`}
            >
              <Wifi size={24} className={activeMethod === 'posnet' ? 'text-green-500' : ''} />
              <span className="font-semibold tracking-wide">Terminal Física (POS)</span>
            </button>
          </div>

          {/* Columna Derecha: Vista Dinámica */}
          <div className="lg:w-2/3 relative flex items-center justify-center min-h-[400px]">
            
            {/* VISTA 1: TARJETA 3D */}
            {activeMethod === 'tarjeta' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col items-center gap-8">
                
                {/* Contenedor de la Tarjeta con perspectiva 3D */}
                <div className="w-full max-w-md perspective-1000" style={{ perspective: '1000px' }}>
                  <motion.div
                    className="w-full aspect-[1.58/1] relative"
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Frente de la tarjeta */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-gray-900 via-gray-800 to-coffee-900 rounded-2xl p-6 flex flex-col justify-between shadow-xl border border-gray-700 overflow-hidden" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-coffee-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                      <div className="flex justify-between items-start">
                        <ShieldCheck className="text-coffee-500" size={32} />
                        <span className="font-serif italic text-gray-400">Premium</span>
                      </div>
                      <div className="space-y-4 z-10">
                        <div className="font-mono text-2xl tracking-[0.15em] text-gray-200">
                          {cardData.number || '#### #### #### ####'}
                        </div>
                        <div className="flex justify-between text-sm uppercase tracking-widest text-gray-400">
                          <span>{cardData.name || 'NOMBRE APELLIDO'}</span>
                          <span>{cardData.expiry || 'MM/YY'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Dorso de la tarjeta */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-gray-900 via-gray-800 to-coffee-900 rounded-2xl flex flex-col shadow-xl border border-gray-700" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                      <div className="w-full h-12 bg-black mt-6"></div>
                      <div className="px-6 py-4 flex-grow flex flex-col justify-center">
                        <div className="w-full bg-gray-200 h-10 rounded flex items-center justify-end px-4">
                          <span className="font-mono text-black font-bold">{cardData.cvv || '***'}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Formulario de inputs */}
                <div className="w-full max-w-md grid grid-cols-2 gap-4">
                  <input 
                    type="text" placeholder="Número de Tarjeta" maxLength={19}
                    className="col-span-2 bg-coffee-900/50 border border-coffee-800 rounded-lg p-3 text-white focus:border-coffee-500 focus:outline-none transition-colors"
                    onChange={(e) => setCardData({...cardData, number: e.target.value})}
                    onFocus={() => setIsFlipped(false)}
                  />
                  <input 
                    type="text" placeholder="Nombre" 
                    className="col-span-2 bg-coffee-900/50 border border-coffee-800 rounded-lg p-3 text-white focus:border-coffee-500 focus:outline-none transition-colors"
                    onChange={(e) => setCardData({...cardData, name: e.target.value})}
                    onFocus={() => setIsFlipped(false)}
                  />
                  <input 
                    type="text" placeholder="MM/YY" maxLength={5}
                    className="bg-coffee-900/50 border border-coffee-800 rounded-lg p-3 text-white focus:border-coffee-500 focus:outline-none transition-colors"
                    onChange={(e) => setCardData({...cardData, expiry: e.target.value})}
                    onFocus={() => setIsFlipped(false)}
                  />
                  <input 
                    type="text" placeholder="CVV" maxLength={4}
                    className="bg-coffee-900/50 border border-coffee-800 rounded-lg p-3 text-white focus:border-coffee-500 focus:outline-none transition-colors"
                    onChange={(e) => setCardData({...cardData, cvv: e.target.value})}
                    onFocus={() => setIsFlipped(true)}
                    onBlur={() => setIsFlipped(false)}
                  />
                </div>
              </motion.div>
            )}

            {/* VISTA 2: CÓDIGO QR */}
            {activeMethod === 'qr' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-2xl">
                  {/* Este QR es real. Genera una URL de prueba al escanearse. */}
                  <QRCodeSVG value="https://www.mercadopago.com.ar/" size={200} level="H" fgColor="#1c1614" />
                </div>
                <div>
                  <h4 className="text-2xl font-serif font-bold mb-2">Escanea para pagar</h4>
                  <p className="text-gray-400 font-light">Abre tu app bancaria o billetera virtual.</p>
                </div>
              </motion.div>
            )}

            {/* VISTA 3: MERCADO PAGO */}
            {activeMethod === 'mp' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center gap-8 w-full max-w-sm">
                <div className="w-24 h-24 bg-[#009EE3]/10 rounded-full flex items-center justify-center">
                  <Smartphone size={40} className="text-[#009EE3]" />
                </div>
                <div>
                  <h4 className="text-2xl font-serif font-bold mb-4">Checkout Pro</h4>
                  <p className="text-gray-400 font-light mb-8">Serás redirigido a la plataforma segura de Mercado Pago para finalizar tu compra.</p>
                  <button className="w-full bg-[#009EE3] hover:bg-[#008ACA] text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-lg shadow-blue-500/20">
                    Pagar con Mercado Pago
                  </button>
                </div>
              </motion.div>
            )}

            {/* VISTA 4: POSNET / BLUETOOTH */}
            {activeMethod === 'posnet' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center gap-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-green-500 animate-ping rounded-full opacity-20"></div>
                  <div className="relative bg-coffee-800 p-8 rounded-full border border-green-500/30">
                    <Wifi size={48} className="text-green-500" />
                  </div>
                </div>
                <div>
                  <h4 className="text-2xl font-serif font-bold mb-2">Sincronización Física</h4>
                  <p className="text-green-400 font-mono text-sm mb-8">{posnetStatus}</p>
                  <button onClick={handlePosnetConnect} className="border border-green-500 text-green-500 hover:bg-green-500 hover:text-coffee-900 font-bold py-3 px-8 rounded-xl transition-all">
                    Vincular Terminal
                  </button>
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}