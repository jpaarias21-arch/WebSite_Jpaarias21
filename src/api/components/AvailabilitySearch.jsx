import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, Search, Check, X, Loader2, Users } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PROPERTIES } from '@/lib/properties';

const formatDate = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const formatDateDisplay = (d) => {
  if (!d) return '';
  const date = new Date(d);
  return date.toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' });
};

const nightsBetween = (a, b) => {
  if (!a || !b) return 0;
  return Math.round((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24));
};

// Check if a booking overlaps with the selected range
const hasOverlap = (booking, checkIn, checkOut) => {
  const bStart = new Date(booking.check_in);
  const bEnd = new Date(booking.check_out);
  const sStart = new Date(checkIn);
  const sEnd = new Date(checkOut);
  return bStart < sEnd && sStart < bEnd;
};

const PROPERTY_LABEL = {
  barra_honda: 'Barra Honda',
  casa_carrillo: 'Casa Carrillo',
};

export default function AvailabilitySearch() {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const today = formatDate(new Date());
  const nights = nightsBetween(checkIn, checkOut);
  const canSearch = checkIn && checkOut && nights > 0;

  // Preload all bookings once
  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Booking.filter(
          { status: { $in: ['pending', 'confirmed'] } },
          '-created_date',
          500
        );
        setBookings(data);
      } catch (e) {
        // silent — search just won't filter
      }
    };
    load();
  }, []);

  const handleSearch = () => {
    if (!canSearch) return;
    setLoading(true);
    setTimeout(() => {
      setSearched(true);
      setLoading(false);
    }, 400);
  };

  const getPropertyAvailability = (propertyId) => {
    if (!searched || !canSearch) return null;
    const conflicts = bookings.filter(
      (b) => b.property === propertyId && hasOverlap(b, checkIn, checkOut)
    );
    return conflicts.length === 0;
  };

  const handleReserve = (slug) => {
    navigate(`/propiedad/${slug}`);
    setTimeout(() => document.getElementById('reserva')?.scrollIntoView({ behavior: 'smooth' }), 300);
  };

  return (
    <div className="bg-[#FBFAF8] py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Disponibilidad rápida</p>
          <h2 className="font-heading text-3xl md:text-4xl text-[#0F1F1A]">
            ¿Qué santuario está libre en tus fechas?
          </h2>
        </div>

        {/* Search bar */}
        <div className="bg-white rounded-xl shadow-lg border border-[#0F1F1A]/8 p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 md:gap-4 items-end">
            <div className="relative">
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Llegada</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2A5B5F]" />
                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => { setCheckIn(e.target.value); setSearched(false); }}
                  className="w-full pl-9 pr-3 py-3 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm text-[#0F1F1A] focus:outline-none focus:border-[#2A5B5F] transition-colors"
                />
              </div>
            </div>
            <div className="relative">
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Salida</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2A5B5F]" />
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || today}
                  onChange={(e) => { setCheckOut(e.target.value); setSearched(false); }}
                  className="w-full pl-9 pr-3 py-3 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm text-[#0F1F1A] focus:outline-none focus:border-[#2A5B5F] transition-colors"
                />
              </div>
            </div>
            <button
              onClick={handleSearch}
              disabled={!canSearch || loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2A5B5F] text-[#FBFAF8] text-sm font-medium rounded hover:bg-[#1f4749] transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap h-[50px]"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              Ver disponibilidad
            </button>
          </div>

          {checkIn && checkOut && nights <= 0 && (
            <p className="text-xs text-red-500 mt-3">La fecha de salida debe ser posterior a la de llegada.</p>
          )}
          {searched && nights > 0 && (
            <p className="text-xs text-[#0F1F1A]/50 mt-3 text-center">
              {formatDateDisplay(checkIn)} → {formatDateDisplay(checkOut)} · {nights} {nights === 1 ? 'noche' : 'noches'}
            </p>
          )}
        </div>

        {/* Results */}
        <AnimatePresence>
          {searched && canSearch && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid md:grid-cols-2 gap-4 mt-6"
            >
              {Object.values(PROPERTIES).map((property) => {
                const available = getPropertyAvailability(property.id);
                return (
                  <div
                    key={property.id}
                    className={`bg-white rounded-xl border-2 p-5 transition-all ${
                      available ? 'border-[#7BAFA8]/60 shadow-md' : 'border-[#0F1F1A]/10 opacity-70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-heading text-xl text-[#0F1F1A]">{property.name}</h3>
                        <p className="text-xs text-[#0F1F1A]/50">{property.location}</p>
                      </div>
                      {available !== null && (
                        <span
                          className={`shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                            available ? 'bg-[#7BAFA8]/15 text-[#2A5B5F]' : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {available ? <><Check size={12} /> Disponible</> : <><X size={12} /> Ocupado</>}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[#0F1F1A]/50 mb-4">
                      <span className="flex items-center gap-1"><Users size={12} /> {property.specs.capacity} huéspedes</span>
                      <span>{property.specs.bedrooms} hab.</span>
                    </div>
                    {available && (
                      <button
                        onClick={() => handleReserve(property.slug)}
                        className="w-full py-2.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm rounded hover:bg-[#1f4749] transition-colors"
                      >
                        Reservar ahora
                      </button>
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}