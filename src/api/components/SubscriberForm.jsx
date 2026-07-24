import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Loader2, Check, PartyPopper } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function SubscriberForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [interest, setInterest] = useState('ambas');
  const [showExtra, setShowExtra] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setError('');
    try {
      await base44.entities.Subscriber.create({
        email,
        name: name || undefined,
        birth_date: birthDate || undefined,
        interest,
        active: true,
      });
      setDone(true);
    } catch (err) {
      setError('No pudimos registrar tu suscripción. Inténtalo de nuevo.');
    }
    setSubmitting(false);
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#2A5B5F]/20 border border-[#7BAFA8]/30 rounded-lg p-6 text-center"
      >
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#7BAFA8] flex items-center justify-center">
          <Check size={20} className="text-[#0F1F1A]" />
        </div>
        <p className="font-heading text-xl text-[#FBFAF8] mb-1">¡Bienvenido a la familia CasaCarrillo!</p>
        <p className="text-sm text-[#E8E2D6]/70">
          Te enviaremos ofertas especiales y, si nos dejaste tu cumpleaños, una sorpresa a tiempo.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7BAFA8]" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            required
            className="w-full pl-10 pr-4 py-3 bg-[#0F1F1A] border border-[#E8E2D6]/20 rounded text-sm text-[#FBFAF8] placeholder:text-[#E8E2D6]/30 focus:outline-none focus:border-[#7BAFA8] transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={submitting || !email}
          className="px-6 py-3 bg-[#7BAFA8] text-[#0F1F1A] text-sm font-semibold rounded hover:bg-[#6ba09a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
        >
          {submitting ? <Loader2 size={16} className="animate-spin" /> : 'Suscribirme'}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setShowExtra(!showExtra)}
        className="text-xs text-[#7BAFA8] hover:text-[#FBFAF8] transition-colors flex items-center gap-1"
      >
        <PartyPopper size={12} /> ¿Quieres recibir saludo de cumpleaños y personalizar?
      </button>

      <AnimatePresence>
        {showExtra && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden space-y-3"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre (opcional)"
              className="w-full px-4 py-3 bg-[#0F1F1A] border border-[#E8E2D6]/20 rounded text-sm text-[#FBFAF8] placeholder:text-[#E8E2D6]/30 focus:outline-none focus:border-[#7BAFA8] transition-colors"
            />
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full px-4 py-3 bg-[#0F1F1A] border border-[#E8E2D6]/20 rounded text-sm text-[#FBFAF8] placeholder:text-[#E8E2D6]/30 focus:outline-none focus:border-[#7BAFA8] transition-colors"
            />
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full px-4 py-3 bg-[#0F1F1A] border border-[#E8E2D6]/20 rounded text-sm text-[#FBFAF8] focus:outline-none focus:border-[#7BAFA8] transition-colors cursor-pointer"
            >
              <option value="ambas">Me interesan ambas propiedades</option>
              <option value="barra_honda">Solo Barra Honda</option>
              <option value="casa_carrillo">Solo Casa Carrillo</option>
            </select>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="text-red-400 text-xs">{error}</p>}
      <p className="text-[10px] text-[#E8E2D6]/40 leading-relaxed">
        Al suscribirte aceptas recibir correos de CasaCarrillo. Puedes darte de baja cuando quieras.
      </p>
    </form>
  );
}