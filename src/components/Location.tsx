import { motion } from 'framer-motion';

export default function Location() {
	return (
		<section className="py-24 px-6 max-w-7xl mx-auto">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				className="bg-coffee-800/50 rounded-lg p-8 shadow-lg"
			>
				<h2 className="text-sm tracking-[0.3em] text-coffee-500 uppercase font-semibold mb-4">Dónde estamos</h2>
				<h3 className="text-3xl font-serif font-bold mb-6">Visítanos en nuestra cafetería</h3>
				<p className="text-gray-300 mb-6">Calle de los Graneros 123, Ciudad de Café — Abierto de lunes a sábado, 8:00–18:00</p>

				<div className="w-full h-[360px] rounded overflow-hidden">
					<iframe
						title="mapa-cafeteria"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019..."
						className="w-full h-full border-0"
						loading="lazy"
					></iframe>
				</div>
			</motion.div>
		</section>
	);
}
