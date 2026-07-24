import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Calendar, Users, User, Mail, Phone, Cake, MessageSquare } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useCurrency } from '@/lib/CurrencyContext';

const formatDateDisplay = (d) => {
  if (!d) return '—';
  const date = new Date(d);
  return date.toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' });
};

const nightsBetween = (a, b) => {
  if (!a || !b) return 0;
  const ms = new Date(b) - new Date(a);
  return Math.round(ms / (1000 * 60 * 60 * 24));
};

const formatDate = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const inputClass =
  'w-full pl-11 pr-4 py-4 bg-[#FBFAF8]/5 border border-[#FBFAF8]/10 rounded text-base text-[#FBFAF8] placeholder:text-[#E8E2D6]/30 focus:outline-none focus:border-[#7BAFA8] transition-colors';

export default function BookingForm({ property, checkIn, checkOut, adults, setAdults, children, setChildren }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const { formatPrice, formatUnit } = useCurrency();

  const nights = nightsBetween(checkIn, checkOut);
  const total = nights * property.pricePerNight;
  const totalGuests = (Number(adults) || 0) + (Number(children) || 0);
  const canProceed = checkIn && checkOut && nights > 0;

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      await base44.entities.Booking.create({
        property: property.id,
        guest_name: name,
        email,
        phone,
        birth_date: birthDate || undefined,
        check_in: formatDate(checkIn),
        check_out: formatDate(checkOut),
        adults: Number(adults) || 1,
        children: Number(children) || 0,
        notes: message,
        status: 'pending',
      });

      await base44.integrations.Core.SendEmail({
        to: 'jpaarias21@gmail.com',
        subject: `Nueva reserva — ${property.name} (${name})`,
        body: `
          <div style="font-family: Inter, Arial, sans-serif; color: #0F1F1A; max-width: 600px; margin: auto; padding: 24px;">
            <h2 style="color: #2A5B5F; margin-bottom: 8px;">Nueva solicitud de reserva 🔔</h2>
            <p style="color: #0F1F1A; opacity: 0.6; margin-bottom: 24px;">Se ha completado un formulario de reserva en CasaCarrillo. A continuación los datos del huésped:</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5; width: 140px;">Propiedad</td><td style="padding: 8px 0; font-weight: 600;">${property.name}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Huésped</td><td style="padding: 8px 0;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Email</td><td style="padding: 8px 0;">${email}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Teléfono</td><td style="padding: 8px 0;">${phone}</td></tr>
              ${birthDate ? `<tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Cumpleaños</td><td style="padding: 8px 0;">${formatDateDisplay(birthDate)}</td></tr>` : ''}
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Llegada</td><td style="padding: 8px 0;">${formatDateDisplay(checkIn)}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Salida</td><td style="padding: 8px 0;">${formatDateDisplay(checkOut)}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Noches</td><td style="padding: 8px 0;">${nights}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Huéspedes</td><td style="padding: 8px 0;">${adults} adultos${children ? `, ${children} niños` : ''}</td></tr>
              <tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5;">Total</td><td style="padding: 8px 0; font-weight: 600; color: #2A5B5F;">$${total} USD</td></tr>
              ${message ? `<tr><td style="padding: 8px 0; color: #0F1F1A; opacity: 0.5; vertical-align: top;">Notas</td><td style="padding: 8px 0;">${message}</td></tr>` : ''}
            </table>
            <p style="margin-top: 24px; font-size: 12px; color: #0F1F1A; opacity: 0.4;">Este correo fue generado automáticamente desde el sitio web de CasaCarrillo.</p>
          </div>
        `,
      });

      setDone(true);

      const waPhone = '50689806006';
      const waText = encodeURIComponent(
        `🔔 *Nueva reserva recibida*\n\n` +
        `🏠 *Propiedad:* ${property.name}\n` +
        `👤 *Huésped:* ${name}\n` +
        `📧 *Email:* ${email}\n` +
        `📱 *Teléfono:* ${phone}\n` +
        (birthDate ? `🎂 *Cumpleaños:* ${formatDateDisplay(birthDate)}\n` : '') +
        `📅 *Llegada:* ${formatDateDisplay(checkIn)}\n` +
        `📅 *Salida:* ${formatDateDisplay(checkOut)}\n` +
        `🌙 *Noches:* ${nights}\n` +
        `👥 *Huéspedes:* ${adults} adultos${children ? `, ${children} niños` : ''}\n` +
        `💵 *Total:* $${total} USD` +
        (message ? `\n\n📝 *Notas:* ${message}` : '')
      );
      window.open(`https://wa.me/${waPhone}?text=${waText}`, '_blank');
    } catch (e) {
      setError('No pudimos procesar tu solicitud. Inténtalo de nuevo.');
    }
    setSubmitting(false);
  };

  if (done) {
    return (
      <div className="bg-[#0F1F1A] p-8 md:p-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#7BAFA8] flex items-center justify-center"
        >
          <Check size={28} className="text-[#0F1F1A]" />
        </motion.div>
        <h3 className="font-heading text-3xl text-[#FBFAF8] mb-3">Solicitud enviada</h3>
        <p className="text-[#E8E2D6]/70 max-w-md mx-auto leading-relaxed">
          Hemos recibido tu reserva para <strong className="text-[#FBFAF8]">{property.name}</strong>.
          Te contactaremos en breve para confirmar disponibilidad y coordinar el pago.
        </p>
        <p className="text-xs text-[#E8E2D6]/40 mt-6">
          {formatDateDisplay(checkIn)} → {formatDateDisplay(checkOut)} · {totalGuests} huéspedes · {nights} noches · {formatPrice(total)}
        </p>
        <a
          href={`https://wa.me/50689806006?text=${encodeURIComponent(
            `🔔 *Nueva reserva recibida*\n\n` +
            `🏠 *Propiedad:* ${property.name}\n` +
            `👤 *Huésped:* ${name}\n` +
            `📧 *Email:* ${email}\n` +
            `📱 *Teléfono:* ${phone}\n` +
            `📅 *Llegada:* ${formatDateDisplay(checkIn)}\n` +
            `📅 *Salida:* ${formatDateDisplay(checkOut)}\n` +
            `🌙 *Noches:* ${nights}\n` +
            `💵 *Total:* $${total} USD`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-[#25D366] text-white text-sm font-medium rounded hover:bg-[#1ebe57] transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.148-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          Enviar detalle por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="bg-[#0F1F1A] p-5 md:p-10 pb-24 md:pb-10 relative">
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-1 flex-1 rounded transition-colors ${step >= s ? 'bg-[#7BAFA8]' : 'bg-[#FBFAF8]/15'}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="font-heading text-2xl text-[#FBFAF8] mb-6">Tu estancia</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[#FBFAF8]/5 rounded-lg">
                <Calendar size={20} className="text-[#7BAFA8]" />
                <div className="flex-1">
                  <p className="text-xs text-[#E8E2D6]/50">Llegada — Salida</p>
                  <p className="text-[#FBFAF8] text-sm">
                    {formatDateDisplay(checkIn)} → {formatDateDisplay(checkOut)}
                  </p>
                </div>
                {nights > 0 && <span className="text-[#7BAFA8] text-sm">{nights} noches</span>}
              </div>

              <div className="flex items-center gap-4 p-4 bg-[#FBFAF8]/5 rounded-lg">
                <Users size={20} className="text-[#7BAFA8]" />
                <div className="flex-1">
                  <p className="text-xs text-[#E8E2D6]/50">Adultos</p>
                </div>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="bg-transparent text-[#FBFAF8] text-sm border-b border-[#FBFAF8]/20 focus:outline-none focus:border-[#7BAFA8] cursor-pointer"
                >
                  {Array.from({ length: property.specs.capacity }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} className="bg-[#0F1F1A]">{n}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4 p-4 bg-[#FBFAF8]/5 rounded-lg">
                <Users size={20} className="text-[#7BAFA8]" />
                <div className="flex-1">
                  <p className="text-xs text-[#E8E2D6]/50">Niños</p>
                </div>
                <select
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="bg-transparent text-[#FBFAF8] text-sm border-b border-[#FBFAF8]/20 focus:outline-none focus:border-[#7BAFA8] cursor-pointer"
                >
                  {Array.from({ length: property.specs.capacity }, (_, i) => i).map((n) => (
                    <option key={n} value={n} className="bg-[#0F1F1A]">{n}</option>
                  ))}
                </select>
              </div>

              {canProceed && (
                <div className="flex justify-between items-center pt-4 border-t border-[#FBFAF8]/10">
                  <span className="text-[#E8E2D6]/60 text-sm">
                    {nights} noches × {formatUnit(property.pricePerNight)}
                  </span>
                  <span className="font-heading text-2xl text-[#FBFAF8]">
                    {formatPrice(total)}
                  </span>
                </div>
              )}
            </div>
            <div className="hidden md:block">
              <button
                disabled={!canProceed}
                onClick={() => setStep(2)}
                className="w-full mt-6 py-3.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm tracking-wide rounded hover:bg-[#1f4749] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Continuar
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="font-heading text-2xl text-[#FBFAF8] mb-6">Tus datos</h3>
            <div className="space-y-5">
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7BAFA8]" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre completo" className={inputClass} />
              </div>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7BAFA8]" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico" className={inputClass} />
              </div>
              <div className="relative">
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7BAFA8]" />
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Teléfono" className={inputClass} />
              </div>
              <div className="relative">
                <Cake size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7BAFA8]" />
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="relative">
                <MessageSquare size={18} className="absolute left-4 top-4 text-[#7BAFA8]" />
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Notas (opcional)"
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>
            <div className="hidden md:flex gap-3 mt-6">
              <button onClick={() => setStep(1)} className="px-6 py-3.5 border border-[#FBFAF8]/20 text-[#FBFAF8] text-sm rounded hover:bg-[#FBFAF8]/5 transition-colors">
                Atrás
              </button>
              <button
                disabled={!name || !email || !phone}
                onClick={() => setStep(3)}
                className="flex-1 py-3.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm tracking-wide rounded hover:bg-[#1f4749] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Continuar
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="font-heading text-2xl text-[#FBFAF8] mb-6">Confirma tu reserva</h3>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Propiedad</span><span className="text-[#FBFAF8]">{property.name}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Llegada</span><span className="text-[#FBFAF8]">{formatDateDisplay(checkIn)}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Salida</span><span className="text-[#FBFAF8]">{formatDateDisplay(checkOut)}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Adultos</span><span className="text-[#FBFAF8]">{adults}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Niños</span><span className="text-[#FBFAF8]">{children}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Nombre</span><span className="text-[#FBFAF8]">{name}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Correo</span><span className="text-[#FBFAF8]">{email}</span></div>
              <div className="flex justify-between text-[#E8E2D6]/70"><span>Teléfono</span><span className="text-[#FBFAF8]">{phone}</span></div>
              {birthDate && (
                <div className="flex justify-between text-[#E8E2D6]/70"><span>Cumpleaños</span><span className="text-[#FBFAF8]">{formatDateDisplay(birthDate)}</span></div>
              )}
              <div className="flex justify-between items-center pt-4 border-t border-[#FBFAF8]/10">
                <span className="text-[#E8E2D6]/60">{nights} noches × {formatUnit(property.pricePerNight)}</span>
                <span className="font-heading text-2xl text-[#FBFAF8]">{formatPrice(total)}</span>
              </div>
            </div>
            {error && <p className="text-red-400 text-xs mb-4">{error}</p>}
            <div className="hidden md:flex gap-3">
              <button onClick={() => setStep(2)} disabled={submitting} className="px-6 py-3.5 border border-[#FBFAF8]/20 text-[#FBFAF8] text-sm rounded hover:bg-[#FBFAF8]/5 transition-colors">
                Atrás
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 py-3.5 bg-[#7BAFA8] text-[#0F1F1A] text-sm font-semibold tracking-wide rounded hover:bg-[#6ba09a] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? <><Loader2 size={16} className="animate-spin" /> Enviando…</> : 'Confirmar reserva'}
              </button>
            </div>
            <p className="hidden md:block text-xs text-[#E8E2D6]/40 mt-4 text-center">
              No se cobra ahora. Confirmaremos disponibilidad y coordinaremos el pago.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky action bar — mobile only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0F1F1A] border-t border-[#FBFAF8]/10 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {step === 1 && (
          <button
            disabled={!canProceed}
            onClick={() => setStep(2)}
            className="w-full py-4 bg-[#2A5B5F] text-[#FBFAF8] text-sm tracking-wide rounded hover:bg-[#1f4749] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Continuar
          </button>
        )}
        {step === 2 && (
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="px-5 py-4 border border-[#FBFAF8]/20 text-[#FBFAF8] text-sm rounded hover:bg-[#FBFAF8]/5 transition-colors">
              Atrás
            </button>
            <button
              disabled={!name || !email || !phone}
              onClick={() => setStep(3)}
              className="flex-1 py-4 bg-[#2A5B5F] text-[#FBFAF8] text-sm tracking-wide rounded hover:bg-[#1f4749] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Continuar
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="flex gap-3">
            <button onClick={() => setStep(2)} disabled={submitting} className="px-5 py-4 border border-[#FBFAF8]/20 text-[#FBFAF8] text-sm rounded hover:bg-[#FBFAF8]/5 transition-colors">
              Atrás
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex-1 py-4 bg-[#7BAFA8] text-[#0F1F1A] text-sm font-semibold tracking-wide rounded hover:bg-[#6ba09a] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {submitting ? <><Loader2 size={16} className="animate-spin" /> Enviando…</> : 'Confirmar reserva'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}