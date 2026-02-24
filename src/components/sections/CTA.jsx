import React from 'react';
import { WhatsAppIcon } from '../ui/WhatsAppButton';

export default function CTA() {
  return (
    <section className="py-20 bg-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">¿Listo para deslumbrar a tus invitados?</h2>
        <p className="text-pink-100 text-lg md:text-xl mb-10">No te preocupes por la tecnología. Mándanos los datos de tu evento y nosotros creamos la magia.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-stone-900 hover:bg-stone-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
            <WhatsAppIcon className="w-5 h-5" /> Escríbenos por WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}