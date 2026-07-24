import { useState, useEffect } from 'react';
import { Calendar, Users, Mail, Phone, Home, Loader2, Check, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const PROPERTY_LABEL = {
  barra_honda: 'Barra Honda',
  casa_carrillo: 'Casa Carrillo',
};

const STATUS_LABEL = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  cancelled: 'Cancelada',
};

const STATUS_COLOR = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const formatDate = (d) => d ? new Date(d).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

export default function BookingsSummary() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Booking.list('-created_date', 500);
        setBookings(data);
      } catch (e) {}
      setLoading(false);
    };
    load();
  }, []);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    try {
      await base44.entities.Booking.update(id, { status });
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    } catch (e) {}
    setUpdating(null);
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 size={24} className="animate-spin text-[#2A5B5F]" />
      </div>
    );
  }

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total', val: stats.total, color: 'text-[#0F1F1A]' },
          { label: 'Pendientes', val: stats.pending, color: 'text-amber-600' },
          { label: 'Confirmadas', val: stats.confirmed, color: 'text-green-600' },
          { label: 'Canceladas', val: stats.cancelled, color: 'text-red-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-[#0F1F1A]/10 rounded-lg p-4">
            <p className={`font-heading text-3xl ${s.color}`}>{s.val}</p>
            <p className="text-xs text-[#0F1F1A]/50 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {[
          { key: 'all', label: 'Todas' },
          { key: 'pending', label: 'Pendientes' },
          { key: 'confirmed', label: 'Confirmadas' },
          { key: 'cancelled', label: 'Canceladas' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded text-sm transition-colors ${
              filter === f.key
                ? 'bg-[#2A5B5F] text-[#FBFAF8]'
                : 'bg-white border border-[#0F1F1A]/10 text-[#0F1F1A]/60 hover:border-[#2A5B5F]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Bookings list */}
      {filtered.length === 0 ? (
        <p className="text-center text-[#0F1F1A]/50 py-12">No hay reservas en esta categoría.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => (
            <div key={b.id} className="bg-white border border-[#0F1F1A]/10 rounded-lg p-4 md:p-5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-heading text-lg text-[#0F1F1A]">{b.guest_name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[b.status]}`}>
                      {STATUS_LABEL[b.status]}
                    </span>
                    <span className="text-xs text-[#0F1F1A]/40">
                      {new Date(b.created_date).toLocaleDateString('es-CR')}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-1 text-sm text-[#0F1F1A]/60">
                    <span className="flex items-center gap-2"><Home size={14} className="text-[#2A5B5F]" /> {PROPERTY_LABEL[b.property] || b.property}</span>
                    <span className="flex items-center gap-2"><Calendar size={14} className="text-[#2A5B5F]" /> {formatDate(b.check_in)} → {formatDate(b.check_out)}</span>
                    <span className="flex items-center gap-2"><Users size={14} className="text-[#2A5B5F]" /> {b.adults} adultos{b.children ? `, ${b.children} niños` : ''}</span>
                    <span className="flex items-center gap-2"><Mail size={14} className="text-[#2A5B5F]" /> {b.email}</span>
                    <span className="flex items-center gap-2"><Phone size={14} className="text-[#2A5B5F]" /> {b.phone}</span>
                  </div>
                  {b.notes && (
                    <p className="text-sm text-[#0F1F1A]/50 italic bg-[#FBFAF8] rounded p-2 mt-2">"{b.notes}"</p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => updateStatus(b.id, 'confirmed')}
                    disabled={updating === b.id || b.status === 'confirmed'}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs bg-green-50 text-green-700 rounded hover:bg-green-100 disabled:opacity-30 transition-colors"
                  >
                    <Check size={14} /> Confirmar
                  </button>
                  <button
                    onClick={() => updateStatus(b.id, 'cancelled')}
                    disabled={updating === b.id || b.status === 'cancelled'}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs bg-red-50 text-red-700 rounded hover:bg-red-100 disabled:opacity-30 transition-colors"
                  >
                    <X size={14} /> Cancelar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}