import React from 'react';
import { 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Gift, 
  Music, 
  Smartphone, 
  QrCode, 
  Clock
} from 'lucide-react';

export default function Features() {
  // Guardamos la información en un arreglo para mantener el código HTML (JSX) limpio
  const features = [
    { icon: <QrCode className="w-6 h-6 text-pink-600" />, title: "Accesos con Código QR", desc: "Pases únicos e irrepetibles para un control total en la entrada de tu evento." },
    { icon: <CheckCircle2 className="w-6 h-6 text-pink-600" />, title: "Confirmación (RSVP)", desc: "Tus invitados confirman su asistencia con un solo clic directamente a tu WhatsApp o panel." },
    { icon: <MapPin className="w-6 h-6 text-pink-600" />, title: "Ubicación GPS", desc: "Botones enlazados a Google Maps y Waze para que nadie se pierda al llegar." },
    { icon: <Gift className="w-6 h-6 text-pink-600" />, title: "Mesa de Regalos", desc: "Agregamos los enlaces a tus tiendas departamentales favoritas o tus datos bancarios." },
    { icon: <Clock className="w-6 h-6 text-pink-600" />, title: "Cuenta Regresiva", desc: "Un reloj animado marcando los días, horas y minutos exactos para el gran día." },
    { icon: <Calendar className="w-6 h-6 text-pink-600" />, title: "Agendar en Calendario", desc: "Tus invitados podrán guardar la fecha en su celular para recibir recordatorios." },
    { icon: <Music className="w-6 h-6 text-pink-600" />, title: "Música de Fondo", desc: "Tu canción favorita sonando automáticamente al abrir la invitación." },
    { icon: <Smartphone className="w-6 h-6 text-pink-600" />, title: "Galería e Itinerario", desc: "Secciones hermosas para mostrar tus fotos, el código de vestimenta y el cronograma." },
  ];

  return (
    <section id="incluye" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">¿Qué incluye tu invitación digital?</h2>
          <p className="text-lg text-stone-600">Nosotros la armamos a tu medida. Dependiendo de tu evento, tu invitación puede llevar todas estas increíbles funciones:</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-shadow hover:border-pink-100">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-5">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}