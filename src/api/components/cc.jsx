import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROPERTIES } from '@/lib/properties';

function Portal({ property, side, onHover, isActive }) {
  const navigate = useNavigate();
  const isLeft = side === 'left';

  return (
    <div
      className={`relative overflow-hidden flex-1 transition-all duration-[1.2s] ease-out cursor-pointer ${
        isActive ? 'flex-[2]' : 'flex-[1]'
      }`}
      onMouseEnter={() => onHover(side)}
      onMouseLeave={() => onHover(null)}
      onClick={() => navigate(`/propiedad/${property.slug}`)}
    >
      <div
        className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
        style={{ backgroundImage: `url(${property.images[0].url})` }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isActive ? 'bg-black/20' : 'bg-black/50'
        }`}
      />
      <div
        className={`absolute inset-0 flex flex-col justify-end p-8 md:p-14 ${
          isLeft ? 'items-start' : 'items-end text-right'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#E8E2D6]/70 mb-3">
            {property.chapter}
          </p>
          <h2 className="font-heading text-4xl md:text-6xl text-[#FBFAF8] leading-none mb-2">
            {property.name}
          </h2>
          <p className="text-sm text-[#E8E2D6]/80 mb-4">{property.tagline}</p>
          <div className="flex items-center gap-2 text-[#FBFAF8] group">
            <span className="text-sm tracking-wide">
              {isActive ? 'Entrar al santuario' : 'Descubrir'}
            </span>
            <ArrowUpRight
              size={18}
              className={`transition-transform duration-500 ${
                isActive ? 'translate-x-1 -translate-y-1' : ''
              }`}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function DualPortalHero() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="relative h-screen flex flex-col md:flex-row">
      <Portal
        property={PROPERTIES.barra_honda}
        side="left"
        onHover={setHovered}
        isActive={hovered === 'left' || hovered === null}
      />
      <div className="hidden md:block w-px bg-[#FBFAF8]/20 absolute left-1/2 top-0 bottom-0 z-10" />
      <Portal
        property={PROPERTIES.casa_carrillo}
        side="right"
        onHover={setHovered}
        isActive={hovered === 'right' || hovered === null}
      />
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-center">
        <p className="font-heading text-[#FBFAF8]/90 text-lg md:text-xl italic tracking-wide whitespace-nowrap">
          Dos santuarios. Un mismo latido guanacasteco.
        </p>
      </div>
    </section>
  );
}