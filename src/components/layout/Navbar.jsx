import React, { useState } from 'react';
import { Smartphone, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from '../ui/WhatsAppButton';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <Smartphone className="h-8 w-8 text-pink-600" />
            <span className="font-bold text-2xl tracking-tight text-stone-900">
              Te<span className="text-pink-600">InvitoDigital</span>
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#incluye" className="text-stone-600 hover:text-pink-600 font-medium transition-colors">¿Qué incluye?</a>
            <a href="#demos" className="text-stone-600 hover:text-pink-600 font-medium transition-colors">Ver Demos</a>
            <button className="bg-stone-900 hover:bg-stone-800 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
              <WhatsAppIcon className="w-4 h-4" />
              Contactar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-stone-600 hover:text-stone-900"
              aria-label="Alternar menú"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#incluye" className="block px-3 py-2 text-base font-medium text-stone-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              ¿Qué incluye?
            </a>
            <a href="#demos" className="block px-3 py-2 text-base font-medium text-stone-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Ver Demos
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}