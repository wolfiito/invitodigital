import React from 'react';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Secciones
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import Demos from './components/sections/Demos';
import CTA from './components/sections/CTA';

// UI
import WhatsAppButton from './components/ui/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      <WhatsAppButton />
      <Navbar />
      
      {/* Envolvemos el contenido principal en la etiqueta <main> 
        por semántica web y accesibilidad (SEO)
      */}
      <main>
        <Hero />
        <Features />
        <Demos />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}