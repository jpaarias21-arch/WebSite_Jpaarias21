import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import LiveSyncBadge from './LiveSyncBadge';

const WEEKDAYS = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const toDate = (d) => {
  const date = d instanceof Date ? new Date(d) : new Date(d);
  date.setHours(0, 0, 0, 0);
  return date;
};

const formatDate = (d) => {
  const date = toDate(d);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export default function BookingCalendar({ propertyId, checkIn, checkOut, setCheckIn, setCheckOut }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMonth, setViewMonth] = useState(new Date());

  useEffect(() => {
    base44.entities.Booking
      .filter({ property: propertyId, status: { $ne: 'cancelled' } })
      .then((data) => { setBookings(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [propertyId]);

  const isBlocked = useMemo(() => {
    return (date) => bookings.some((b) => {
      if (!b.check_in || !b.check_out) return false;
      const start = toDate(b.check_in);
      const end = toDate(b.check_out);
      const d = toDate(date);
      return d >= start && d < end;
    });
  }, [bookings]);

  const rangeHasBlocked = (start, end) => {
    const cur = new Date(toDate(start));
    const e = toDate(end);
    while (cur < e) {
      if (isBlocked(cur)) return true;
      cur.setDate(cur.getDate() + 1);
    }
    return false;
  };

  const isPast = (date) => toDate(date) < toDate(new Date());

  // Find the next N available check-in dates with at least `minNights` consecutive free nights
  const nextAvailableRanges = useMemo(() => {
    const ranges = [];
    const cursor = toDate(new Date());
    cursor.setDate(cursor.getDate() + 1); // start tomorrow
    const limit = new Date();
    limit.setMonth(limit.getMonth() + 4); // search up to 4 months ahead

    while (ranges.length < 3 && cursor < limit) {
      if (!isBlocked(cursor) && !isPast(cursor)) {
        // find how many consecutive nights are free starting here
        let nights = 0;
        const probe = new Date(cursor);
        const maxProbe = new Date(cursor);
        maxProbe.setDate(maxProbe.getDate() + 14);
        while (probe < maxProbe && !isBlocked(probe) && !isPast(probe)) {
          nights++;
          probe.setDate(probe.getDate() + 1);
        }
        if (nights >= 2) {
          const checkOut = new Date(cursor);
          checkOut.setDate(checkOut.getDate() + Math.min(nights, 7));
          ranges.push({
            checkIn: new Date(cursor),
            checkOut,
            nights: Math.round((checkOut - cursor) / (1000 * 60 * 60 * 24)),
          });
          // skip ahead past this range
          cursor.setTime(checkOut.getTime());
          cursor.setDate(cursor.getDate() + 1);
          continue;
        }
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return ranges;
  }, [bookings]);

  const quickSelect = (range) => {
    setCheckIn(toDate(range.checkIn));
    setCheckOut(toDate(range.checkOut));
  };

  const handleDateClick = (date) => {
    if (isBlocked(date) || isPast(date)) return;
    const d = toDate(date);
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(d);
      setCheckOut(null);
    } else if (d > toDate(checkIn)) {
      if (rangeHasBlocked(checkIn, d)) {
        setCheckIn(d);
        setCheckOut(null);
      } else {
        setCheckOut(d);
      }
    } else {
      setCheckIn(d);
      setCheckOut(null);
    }
  };

  const isInSelectedRange = (date) => {
    if (!checkIn) return false;
    const d = toDate(date);
    const start = toDate(checkIn);
    const end = checkOut ? toDate(checkOut) : null;
    if (end) return d > start && d < end;
    return false;
  };

  const isSelected = (date) => {
    const d = toDate(date);
    return (checkIn && d.getTime() === toDate(checkIn).getTime()) ||
           (checkOut && d.getTime() === toDate(checkOut).getTime());
  };

  const renderMonth = (monthOffset) => {
    const base = new Date(viewMonth);
    base.setMonth(base.getMonth() + monthOffset);
    const year = base.getFullYear();
    const month = base.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    for (let i = 0; i < firstDay.getDay(); i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) days.push(new Date(year, month, d));

    return (
      <div className="flex-1 min-w-0">
        <h4 className="font-heading text-xl text-[#0F1F1A] mb-4 text-center">
          {MONTHS[month]} {year}
        </h4>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-center text-xs text-[#0F1F1A]/40 font-medium py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((date, i) => {
            if (!date) return <div key={i} />;
            const blocked = isBlocked(date);
            const past = isPast(date);
            const disabled = blocked || past;
            const selected = isSelected(date);
            const inRange = isInSelectedRange(date);
            return (
              <button
                key={i}
                disabled={disabled}
                onClick={() => handleDateClick(date)}
                className={`aspect-square text-sm rounded transition-all relative flex items-center justify-center
                  ${selected
                    ? 'bg-[#2A5B5F] text-[#FBFAF8] font-semibold'
                    : inRange
                    ? 'bg-[#2A5B5F]/15 text-[#2A5B5F]'
                    : disabled
                    ? 'text-[#0F1F1A]/20 cursor-not-allowed'
                    : 'text-[#0F1F1A]/70 hover:bg-[#2A5B5F]/10 hover:text-[#2A5B5F] cursor-pointer bg-[#7BAFA8]/8'
                  }`}
              >
                {date.getDate()}
                {!disabled && !selected && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#7BAFA8]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#FBFAF8] p-6 md:p-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="font-heading text-2xl md:text-3xl text-[#0F1F1A]">
            Selecciona tus fechas
          </h3>
          <p className="text-sm text-[#0F1F1A]/50 mt-1">
            Disponibilidad real, sin doble reservas.
          </p>
        </div>
        <LiveSyncBadge />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-6 h-6 animate-spin text-[#2A5B5F]" />
        </div>
      ) : (
        <>
          {/* Quick-select available dates */}
          {nextAvailableRanges.length > 0 && (
            <div className="mb-6 p-4 bg-[#7BAFA8]/10 rounded-lg border border-[#7BAFA8]/20">
              <p className="text-xs uppercase tracking-wide text-[#2A5B5F] mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7BAFA8] animate-pulse" />
                Próximas fechas libres
              </p>
              <div className="flex flex-wrap gap-2">
                {nextAvailableRanges.map((range, i) => (
                  <button
                    key={i}
                    onClick={() => quickSelect(range)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#7BAFA8]/30 rounded text-sm text-[#0F1F1A] hover:bg-[#2A5B5F] hover:text-[#FBFAF8] hover:border-[#2A5B5F] transition-all"
                  >
                    <span className="font-medium">
                      {range.checkIn.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' })}
                    </span>
                    <span className="text-[#0F1F1A]/40">→</span>
                    <span className="font-medium">
                      {range.checkOut.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' })}
                    </span>
                    <span className="text-xs opacity-60 ml-1">{range.nights}n</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => {
                const d = new Date(viewMonth);
                d.setMonth(d.getMonth() - 1);
                setViewMonth(d);
              }}
              className="p-2 hover:bg-[#2A5B5F]/10 rounded transition-colors text-[#0F1F1A]"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full">
              {renderMonth(0)}
              {renderMonth(1)}
            </div>
            <button
              onClick={() => {
                const d = new Date(viewMonth);
                d.setMonth(d.getMonth() + 1);
                setViewMonth(d);
              }}
              className="p-2 hover:bg-[#2A5B5F]/10 rounded transition-colors text-[#0F1F1A]"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-[#0F1F1A]/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-[#2A5B5F]" />
              <span className="text-[#0F1F1A]/60">Seleccionado</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-[#2A5B5F]/15" />
              <span className="text-[#0F1F1A]/60">En rango</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-[#0F1F1A]/5" />
              <span className="text-[#0F1F1A]/60">No disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-[#7BAFA8]/8 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-[#7BAFA8]" />
              </span>
              <span className="text-[#0F1F1A]/60">Día libre</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}