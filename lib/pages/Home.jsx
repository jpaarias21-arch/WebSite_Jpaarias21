import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import DualPortalHero from '@/components/DualPortalHero';
import LiveSyncBadge from '@/components/LiveSyncBadge';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import { PROPERTIES } from '@/lib/properties';
import { useCurrency } from '@/lib/CurrencyContext';
import BlogSection from '@/components/BlogSection';
import AvailabilitySearch from '@/components/AvailabilitySearch';

function PropertyPreview({ property, index }) {
  const navigate = useNavigate();
  const { formatUnit } = useCurrency();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  return (
    <div
      ref={ref}
      className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}
    >
      <div className="flex-1 w-full">
        <div className="relative overflow-hidden h-[50vh] md:h-[60vh] group cursor-pointer" onClick={() => navigate(`/propiedad/${property.slug}`)}>
          <motion.img
            src={property.images[1].url}
            alt={property.name}
            style={{ y }}
            className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#FBFAF8]/90 flex items-center justify-center group-hover:bg-[#2A5B5F] group-hover:text-[#FBFAF8] transition-colors">
            <ArrowUpRight size={18} className="text-[#0F1F1A] group-hover:text-[#FBFAF8]" />
          </div>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">
          {property.chapter}
        </p>
        <h3 className="font-heading text-4xl md:text-5xl text-[#0F1F1A] mb-4">
          {property.name}
        </h3>
        <p className="text-[#0F1F1A]/60 leading-relaxed mb-6 text-balance">
          {property.shortDesc}
        </p>
        <div className="flex gap-6 text-sm text-[#0F1F1A]/50 mb-8">
          <span>{property.specs.bedrooms} hab.</span>
          <span>{property.specs.capacity} huéspedes</span>
          <span>{formatUnit(property.pricePerNight)}/noche</span>
        </div>
        <button
          onClick={() => navigate(`/propiedad/${property.slug}`)}
          className="inline-flex items-center gap-2 text-[#0F1F1A] border-b border-[#0F1F1A] pb-1 hover:gap-3 transition-all"
        >
          Explorar el santuario
          <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const properties = Object.values(PROPERTIES);

  return (
    <div className="bg-[#FBFAF8]">
      <Navbar />
      <DualPortalHero />

      {/* Intro narrative */}
      <section className="bg-[#0F1F1A] py-24 md:py-40">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#7BAFA8] mb-6">
              Guanacaste, Costa Rica
            </p>
            <h2 className="font-heading text-3xl md:text-5xl text-[#FBFAF8] leading-tight italic text-balance">
              Donde la tierra se abre en cuevas milenarias y el océano dibuja bahías de coral. Dos destinos. Una misma alma.
            </h2>
            <div className="mt-12 flex justify-center">
              <LiveSyncBadge variant="dark" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick availability search */}
      <AvailabilitySearch />

      {/* Property previews */}
      <section id="experiencia" className="bg-[#FBFAF8] py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6 space-y-24 md:space-y-40">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Los santuarios</p>
            <h2 className="font-heading text-4xl md:text-6xl text-[#0F1F1A]">
              Elige tu capítulo
            </h2>
          </div>
          {properties.map((p, i) => (
            <PropertyPreview key={p.id} property={p} index={i} />
          ))}
        </div>
      </section>

      <Testimonials />
      <BlogSection />
      <Footer />
    </div>
  );
}