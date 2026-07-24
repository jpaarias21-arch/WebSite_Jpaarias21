import { motion } from 'framer-motion';
import { Clock, MapPin, Mountain, Waves, Compass, Sun, TreePalm } from 'lucide-react';

const EXPERIENCES = [
  {
    icon: Mountain,
    title: 'Cuevas de Barra Honda',
    location: 'Parque Nacional Barra Honda',
    duration: '3–4 horas',
    desc: 'Desciende a las cavernas de piedra caliza con guía certificado. Aventura subterránea única en Costa Rica.',
    tag: 'Aventura',
  },
  {
    icon: Waves,
    title: 'Snorkel en Playa Carrillo',
    location: 'Bahía de Carrillo',
    duration: '2 horas',
    desc: 'Explora arrecifes de coral y peces tropicales en aguas cristalinas, a pasos de la casa.',
    tag: 'Acuático',
  },
  {
    icon: Compass,
    title: 'Senderismo en bosque seco',
    location: 'Reserva Barra Honda',
    duration: 'Half day',
    desc: 'Caminatas entre guanacastes centenarios con avistamiento de guacamayos y monos congos.',
    tag: 'Naturaleza',
  },
  {
    icon: Sun,
    title: 'Atardecer en catamarán',
    location: 'Bahía de Carrillo',
    duration: '3 horas',
    desc: 'Navegación al atardecer con bebidas incluidas. El océano se tiñe de coral mientras el sol desaparece.',
    tag: 'Experiencia',
  },
  {
    icon: TreePalm,
    title: 'Tour de canopy',
    location: 'Selva de Guanacaste',
    duration: '2–3 horas',
    desc: 'Tirolesas sobre el dosel del bosque seco tropical. Adrenalina garantizada para toda la familia.',
    tag: 'Aventura',
  },
  {
    icon: Waves,
    title: 'Kayak en manglares',
    location: 'Río Nosara',
    duration: 'Half day',
    desc: 'Rema entre manglares y observa cocodrilos, aves y monos aulladores en su hábitat natural.',
    tag: 'Acuático',
  },
];

export default function ExperiencesSection() {
  return (
    <section className="bg-[#FBFAF8] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Qué hacer</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#0F1F1A] mb-4">
            Experiencias & Tours
          </h2>
          <p className="text-[#0F1F1A]/60 max-w-2xl mx-auto leading-relaxed">
            Diseñamos cada estancia para ir más allá del descanso. Estos son los tours y
            experiencias que más recomendamos a nuestros huéspedes, todos a corta distancia
            de las propiedades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-[#E8E2D6]/40 rounded-lg overflow-hidden border border-[#0F1F1A]/5 hover:border-[#2A5B5F]/30 hover:shadow-xl transition-all duration-500"
            >
              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-[#2A5B5F] flex items-center justify-center group-hover:bg-[#0F1F1A] transition-colors duration-500">
                    <exp.icon size={22} className="text-[#FBFAF8]" />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-[#2A5B5F] bg-[#2A5B5F]/10 px-3 py-1 rounded-full">
                    {exp.tag}
                  </span>
                </div>
                <h3 className="font-heading text-2xl text-[#0F1F1A] mb-2">
                  {exp.title}
                </h3>
                <p className="text-sm text-[#0F1F1A]/60 leading-relaxed mb-5">
                  {exp.desc}
                </p>
                <div className="flex items-center justify-between text-xs text-[#0F1F1A]/50 pt-4 border-t border-[#0F1F1A]/5">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#2A5B5F]" />
                    {exp.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-[#2A5B5F]" />
                    {exp.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-[#0F1F1A]/40 mt-10">
          Te ayudamos a coordinar reservas para cualquiera de estas experiencias durante tu estancia.
        </p>
      </div>
    </section>
  );
}