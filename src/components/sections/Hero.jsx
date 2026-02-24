import React from 'react';
import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
      <div className="flex-1 text-center lg:text-left">
        <div className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-800 font-semibold text-sm mb-6 border border-pink-200">
          Diseño 100% Personalizado por Expertos
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-tight mb-6">
          La primera impresión de tu evento, <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-pink-700">ahora es inolvidable.</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-600 mb-8 max-w-2xl mx-auto lg:mx-0">
          Sorprende a tus invitados con una invitación digital interactiva. <strong>Nosotros nos encargamos de todo el diseño.</strong> Tú solo envíales el enlace para que confirmen asistencia, vean la ubicación y mucho más.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 justify-center">
          <a 
            href="https://wa.me/526675060170" 
            target="_blank" 
            rel="noreferrer"
            className="fixed bottom-6 right-6 bg-white text-[#25D366] p-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(219,39,119,0.2)] hover:-translate-y-1 transition-all z-[60] flex items-center justify-center group border border-stone-100"
            aria-label="Contactar por WhatsApp"
            >Cotizar mi invitación</a>
          </button>
          <a href="#demos" className="bg-white border-2 border-stone-200 hover:border-stone-300 text-stone-700 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 hover:bg-stone-50">
            <Play className="w-5 h-5" /> Ver Demos en Vivo
          </a>
        </div>
      </div>
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-100 to-stone-100 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
          alt="Invitación en celular" 
          className="rounded-[3rem] shadow-2xl object-cover w-full h-[500px]"
        />
      </div>
    </section>
  );
}