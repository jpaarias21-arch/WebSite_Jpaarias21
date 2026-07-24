import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: 'Despertar con el sonido del océano y terminar el día escuchando los monos aulladores en Barra Honda fue una experiencia que cambió nuestra forma de viajar.',
    author: 'Elena & Marcos',
    origin: 'Buenos Aires, Argentina',
    property: 'Barra Honda',
  },
  {
    quote: 'La atención al detalle es impecable. Cada elemento del apartamento cuenta una historia de Guanacaste. Volveremos sin duda.',
    author: 'Sophie Laurent',
    origin: 'Lyon, Francia',
    property: 'Barra Honda',
  },
  {
    quote: 'Casa Carrillo es lo más cerca que estuve de vivir el paraíso. La playa prácticamente privada y el atardecer desde la terraza son inolvidables.',
    author: 'Familia Herrera',
    origin: 'San José, Costa Rica',
    property: 'Casa Carrillo',
  },
  {
    quote: 'Las cuevas de Barra Honda nos dejaron sin aliento. El apartamento es un refugio perfecto después de un día de aventura: acogedor, limpio y rodeado de naturaleza.',
    author: 'Thomas & Petra Wagner',
    origin: 'Múnich, Alemania',
    property: 'Barra Honda',
  },
  {
    quote: 'Nos hospedamos una semana en Casa Carrillo y ya estamos planeando regresar. La brisa del mar entra por cada ventana. Es el lujo silencioso que buscabamos.',
    author: 'Daniela Rivas',
    origin: 'Ciudad de México, México',
    property: 'Casa Carrillo',
  },
  {
    quote: 'Como familia con niños, Playa Carrillo fue ideal: playa tranquila, sin multitudes, y la casa con todo lo necesario. Los chicos no querían irse.',
    author: 'The Whitmore Family',
    origin: 'Vancouver, Canadá',
    property: 'Casa Carrillo',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-[#E8E2D6] py-24 md:py-36">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-4">Huéspedes</p>
          <h2 className="font-heading text-4xl md:text-6xl text-[#0F1F1A]">
            Voces que nos habitan
          </h2>
        </div>
        <div className="space-y-20">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 md:gap-12 items-start`}
            >
              <div className="flex-1">
                <p className="font-heading text-2xl md:text-4xl text-[#0F1F1A] leading-tight italic">
                  “{t.quote}”
                </p>
              </div>
              <div className="md:w-48 shrink-0 pt-2">
                <span className="inline-block text-xs uppercase tracking-wider text-[#2A5B5F] bg-[#2A5B5F]/10 px-3 py-1 rounded-full mb-3">
                  {t.property}
                </span>
                <p className="text-sm font-medium text-[#0F1F1A]">{t.author}</p>
                <p className="text-xs text-[#0F1F1A]/50 mt-1">{t.origin}</p>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}