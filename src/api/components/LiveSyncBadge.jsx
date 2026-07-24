import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LiveSyncBadge({ variant = 'dark' }) {
  const [showTip, setShowTip] = useState(false);
  const isLight = variant === 'light';

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#2A5B5F]/10 border border-[#2A5B5F]/20">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#7BAFA8] animate-pulse-ring" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2A5B5F]" />
        </span>
        <span
          className={`text-xs tracking-wide font-medium ${
            isLight ? 'text-[#0F1F1A]' : 'text-[#0F1F1A]'
          }`}
        >
          Sincronizado con Airbnb · Booking · VRBO · Expedia
        </span>
      </div>

      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-72 p-4 rounded-lg bg-[#0F1F1A] text-[#E8E2D6] text-xs leading-relaxed shadow-xl z-50"
          >
            Nuestro sistema central está conectado en tiempo real con los calendarios de
            Airbnb, Booking.com, VRBO y Expedia. Tu reserva está garantizada contra doble ocupación.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}