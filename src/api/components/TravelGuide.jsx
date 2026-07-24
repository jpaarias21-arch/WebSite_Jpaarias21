import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Waves, Mountain, Compass, MapPin, Clock, Loader2 } from 'lucide-react';
import TravelGuideMap from '@/components/TravelGuideMap';
import { base44 } from '@/api/base44Client';

const SECTIONS = [
  { key: 'restaurants', title: 'Restaurantes', icon: UtensilsCrossed },
  { key: 'beaches', title: 'Playas escondidas', icon: Waves },
  { key: 'activities', title: 'Actividades locales', icon: Mountain },
];

export default function TravelGuide() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    base44.entities.TravelGuideItem.filter({ active: true }, 'order', 200)
      .then((data) => mounted && setItems(data))
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const getItems = (cat) => items.filter((i) => i.category === cat);

  return (
    <section className="bg-[#FBFAF8] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Guía del Viajero</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#0F1F1A] mb-4">
            Lo que nadie te cuenta de Guanacaste
          </h2>
          <p className="text-[#0F1F1A]/60 max-w-2xl mx-auto leading-relaxed">
            Una curaduría de restaurantes, playas secretas y experiencias auténticas cerca de Barra Honda y Playa Carrillo,
            pensada para que vivas Guanacaste como un local.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={28} className="animate-spin text-[#2A5B5F]" />
          </div>
        ) : (
          <div className="space-y-16">
            {SECTIONS.map((section) => {
              const sectionItems = getItems(section.key);
              if (sectionItems.length === 0) return null;
              return (
                <div key={section.key}>
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-full bg-[#E8E2D6] flex items-center justify-center">
                      <section.icon size={18} className="text-[#2A5B5F]" />
                    </div>
                    <h3 className="font-heading text-2xl md:text-3xl text-[#0F1F1A]">{section.title}</h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {sectionItems.map((item, i) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="group bg-white border border-[#0F1F1A]/8 rounded-lg p-6 hover:border-[#2A5B5F]/40 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h4 className="font-heading text-xl text-[#0F1F1A] leading-tight">{item.name}</h4>
                          {item.type && (
                            <span className="shrink-0 text-[10px] uppercase tracking-wide text-[#2A5B5F] bg-[#2A5B5F]/8 px-2 py-1 rounded-full">
                              {item.type}
                            </span>
                          )}
                          {item.tag && (
                            <span className="shrink-0 text-[10px] uppercase tracking-wide text-[#2A5B5F] bg-[#2A5B5F]/8 px-2 py-1 rounded-full">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#0F1F1A]/65 leading-relaxed mb-3">{item.desc}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#0F1F1A]/45">
                          {item.location && (
                            <span className="flex items-center gap-1">
                              <MapPin size={12} /> {item.location}
                            </span>
                          )}
                          {item.distance && (
                            <span className="flex items-center gap-1">
                              <Compass size={12} /> {item.distance}
                            </span>
                          )}
                          {item.duration && (
                            <span className="flex items-center gap-1">
                              <Clock size={12} /> {item.duration}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive map */}
      <TravelGuideMap />

      <div className="max-w-6xl mx-auto px-6 mt-16 text-center">
        <p className="text-sm text-[#0F1F1A]/50 max-w-xl mx-auto">
          ¿Buscas algo específico? Escríbenos por WhatsApp y te conectamos con guías locales de confianza.
        </p>
      </div>
    </section>
  );
}