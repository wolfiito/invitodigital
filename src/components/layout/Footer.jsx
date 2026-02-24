import React from 'react';
import { Smartphone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="h-6 w-6 text-pink-600" />
              <span className="font-bold text-xl text-stone-900">Te<span className="text-pink-600">Invito</span></span>
            </div>
            <p className="text-stone-500 max-w-md">Especialistas en diseño de invitaciones digitales inteligentes. Facilitamos la organización de tu evento y sorprendemos a tus invitados.</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900 mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#incluye" className="text-stone-500 hover:text-pink-600 transition-colors">¿Qué incluye?</a></li>
              <li><a href="#demos" className="text-stone-500 hover:text-pink-600 transition-colors">Ver Demos</a></li>
              <li><a href="#" className="text-stone-500 hover:text-pink-600 transition-colors">Preguntas Frecuentes</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-stone-900 mb-4">Contacto</h4>
            <ul className="space-y-2 text-stone-500">
              <li>ventas@te-invito.com.mx</li>
              <li>WhatsApp: +52 55 0000 0000</li>
              <li>Lunes a Viernes 9am - 6pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-400">
          <p>© 2026 Te Invito Digital. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-stone-600">Términos y Condiciones</a>
            <a href="#" className="hover:text-stone-600">Aviso de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}