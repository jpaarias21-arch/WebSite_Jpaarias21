import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    category: 'Check-in & Check-out',
    questions: [
      {
        q: '¿A qué hora puedo hacer el check-in?',
        a: 'El check-in está disponible a partir de las 3:00 PM. Si necesitas ingresar antes, contáctanos con anticipación y haremos lo posible por acomodarte según la disponibilidad.',
      },
      {
        q: '¿A qué hora debo dejar la propiedad (check-out)?',
        a: 'El check-out es hasta las 11:00 AM. Si deseas quedarte más tiempo, pregúntanos — si no hay reservas entrantes, podemos extender el horario sin costo adicional.',
      },
      {
        q: '¿Cómo recibo las llaves al llegar?',
        a: 'Usamos un sistema de acceso autónomo. Te enviamos las instrucciones y el código de entrada por WhatsApp y correo 24 horas antes de tu llegada, para que puedas ingresar a la hora que prefieras.',
      },
      {
        q: '¿Necesito mostrar identificación al llegar?',
        a: 'Sí, solicitamos el nombre de la persona responsable de la reserva y su pasaporte o cédula. Es un requisito del registro de turismo de Costa Rica.',
      },
    ],
  },
  {
    category: 'Políticas de cancelación',
    questions: [
      {
        q: '¿Cuál es la política de cancelación?',
        a: 'Cancelación gratuita hasta 14 días antes de la fecha de check-in. Entre 14 y 7 días antes, reembolso del 50%. Menos de 7 días antes, no hay reembolso. En temporada alta (diciembre–enero) se requiere cancelación con 30 días de antelación.',
      },
      {
        q: '¿Se devuelve el depósito de seguridad?',
        a: 'El depósito de seguridad de $200 USD se retiene temporalmente y se libera íntegro dentro de las 48 horas posteriores al check-out, siempre que no haya daños en la propiedad.',
      },
      {
        q: '¿Qué pasa si mi vuelo se retrasa o cancela?',
        a: 'Entendemos que los imprevistos ocurren. Contáctanos lo antes posible — si tienes seguro de viaje o documentación de la aerolínea, evaluamos una excepción a la política estándar.',
      },
    ],
  },
  {
    category: 'Instalaciones & Servicios',
    questions: [
      {
        q: '¿La propiedad tiene Wi-Fi y aire acondicionado?',
        a: 'Sí, todas nuestras propiedades cuentan con Wi-Fi de fibra óptica y aire acondicionado en todas las habitaciones. También hay ventiladores de techo para quienes prefieren la brisa natural.',
      },
      {
        q: '¿La cocina viene equipada?',
        a: 'Totalmente equipada con refrigeradora, estufa, horno, microondas, cafetera, utensilios y vajilla completa. Incluye básicos como sal, aceite, café y especias para que solo traigas tus ingredientes frescos.',
      },
      {
        q: '¿Hay estacionamiento en la propiedad?',
        a: 'Sí, ambas propiedades incluyen estacionamiento privado y seguro dentro del terreno. No hay costo adicional.',
      },
      {
        q: '¿Se aceptan mascotas?',
        a: 'Por respeto a huéspedes con alergias y por la fauna local, no aceptamos mascotas en este momento. Si viajas con tu animal de compañía, podemos recomendarte servicios de cuidado cercanos.',
      },
      {
        q: '¿Puedo organizar un evento o reunión en la propiedad?',
        a: 'Para preservar la tranquilidad que define nuestra experiencia, no permitimos eventos, fiestas ni reuniones grandes. Consulta con nosotros si tienes una necesidad específica y evaluamos caso por caso.',
      },
    ],
  },
  {
    category: 'Ubicación & Transporte',
    questions: [
      {
        q: '¿Cómo llego desde el aeropuerto Daniel Oduber (Liberia)?',
        a: 'El aeropuerto está a aproximadamente 90 minutos en auto. Recomendamos rentar un vehículo — te enviamos coordenadas GPS e instrucciones detalladas de la ruta tras confirmar tu reserva.',
      },
      {
        q: '¿Recomiendan rentar un auto?',
        a: 'Sí, es la mejor manera de explorar Guanacaste a tu ritmo. Ambas propiedades tienen estacionamiento privado. Si prefieres no conducir, podemos coordinar traslados privados desde el aeropificio por un costo adicional.',
      },
    ],
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-[#E8E2D6] py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Preguntas frecuentes</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#0F1F1A] mb-4">
            Antes de reservar
          </h2>
          <p className="text-[#0F1F1A]/60 max-w-2xl mx-auto leading-relaxed">
            Resolvemos las dudas más comunes sobre tu estancia. Si necesitas algo más
            específico, escríbenos por WhatsApp y te respondemos en minutos.
          </p>
        </div>

        <div className="space-y-10">
          {FAQS.map((section, si) => (
            <div key={si}>
              <h3 className="font-heading text-xl text-[#2A5B5F] mb-4 pb-2 border-b border-[#2A5B5F]/20">
                {section.category}
              </h3>
              <div className="space-y-2">
                {section.questions.map((item, qi) => {
                  const key = `${si}-${qi}`;
                  const isOpen = open === key;
                  return (
                    <div
                      key={key}
                      className={`rounded-lg overflow-hidden transition-colors ${
                        isOpen ? 'bg-[#FBFAF8]' : 'bg-[#FBFAF8]/50'
                      }`}
                    >
                      <button
                        onClick={() => setOpen(isOpen ? null : key)}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left"
                      >
                        <span className="text-[#0F1F1A] font-medium text-sm md:text-base">
                          {item.q}
                        </span>
                        <span className="shrink-0 w-7 h-7 rounded-full bg-[#2A5B5F]/10 flex items-center justify-center">
                          {isOpen ? (
                            <Minus size={14} className="text-[#2A5B5F]" />
                          ) : (
                            <Plus size={14} className="text-[#2A5B5F]" />
                          )}
                        </span>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 text-sm text-[#0F1F1A]/65 leading-relaxed">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}