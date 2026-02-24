import React from 'react';
import { Play } from 'lucide-react';

export default function Demos() {
  const demos = [
    { id: 1, title: "Boda Elegante", category: "Boda", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "XV Años Neón", category: "XV Años", image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Bautizo Clásico", category: "Bautizo", image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Evento Corporativo", category: "Empresarial", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  ];

  return (
    <section id="demos" className="py-20 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explora nuestros Demos</h2>
            <p className="text-stone-400 text-lg">Interactúa con ejemplos reales diseñados por nuestro equipo. Así de increíble lucirá la tuya.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {demos.map((demo) => (
            <div key={demo.id} className="group relative rounded-2xl overflow-hidden bg-stone-800 border border-stone-700">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={demo.image} 
                  alt={demo.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="text-pink-400 text-sm font-semibold tracking-wider uppercase mb-2 block">{demo.category}</span>
                <h3 className="text-xl font-bold text-white mb-4">{demo.title}</h3>
                <button className="w-full bg-white text-stone-900 py-3 rounded-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" /> Abrir Invitación
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}