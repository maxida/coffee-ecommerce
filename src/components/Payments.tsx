import { motion } from 'framer-motion';

export default function Payments() {
	return (
		<section className="py-20 px-6 max-w-7xl mx-auto">
			<motion.div
				initial={{ opacity: 0, y: 10 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				className="bg-coffee-800/40 rounded-lg p-8 shadow-md"
			>
				<h2 className="text-sm tracking-[0.3em] text-coffee-500 uppercase font-semibold mb-2">Pagos</h2>
				<h3 className="text-2xl font-serif font-bold mb-4">Formas de pago seguras</h3>
				<p className="text-gray-300 mb-4">Aceptamos tarjetas, Apple Pay y pagos con transferencia bancaria. Todas las transacciones están cifradas y protegidas.</p>

				<div className="flex flex-wrap gap-4 items-center">
					<div className="bg-white/5 rounded p-3">Visa</div>
					<div className="bg-white/5 rounded p-3">Mastercard</div>
					<div className="bg-white/5 rounded p-3">Apple Pay</div>
					<div className="bg-white/5 rounded p-3">Transferencia</div>
				</div>
			</motion.div>
		</section>
	);
}
