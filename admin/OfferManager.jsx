import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Loader2, Send, Check, Calendar, Tag, Percent, MessageCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const PROPERTY_LABEL = {
  barra_honda: 'Barra Honda',
  casa_carrillo: 'Casa Carrillo',
  both: 'Ambas',
};

const DISCOUNT_LABEL = {
  percent: '%',
  fixed: 'USD',
  nights: 'noches',
};

const EMPTY = {
  title: '',
  description: '',
  discount_type: 'percent',
  discount_value: 10,
  property: 'both',
  promo_code: '',
  valid_from: '',
  valid_until: '',
  active: true,
};

export default function OfferManager() {
  const [offers, setOffers] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(null);
  const [sendResult, setSendResult] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const [offerData, subData] = await Promise.all([
        base44.entities.Offer.list('-created_date', 200),
        base44.entities.Subscriber.filter({ active: true }, '-created_date', 500),
      ]);
      setOffers(offerData);
      setSubscribers(subData);
    } catch (e) {}
    setLoading(false);
  };

  const handleSave = async () => {
    setError('');
    if (!editing.title || !editing.description || !editing.valid_from || !editing.valid_until) {
      setError('Completa todos los campos obligatorios.');
      return;
    }
    setSaving(true);
    try {
      if (editing.id) {
        const { id, created_date, updated_date, created_by_id, ...payload } = editing;
        await base44.entities.Offer.update(id, payload);
      } else {
        const { id, created_date, updated_date, created_by_id, ...payload } = editing;
        await base44.entities.Offer.create(payload);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError('No se pudo guardar.');
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta oferta?')) return;
    try {
      await base44.entities.Offer.delete(id);
      setOffers((prev) => prev.filter((o) => o.id !== id));
    } catch (e) {}
  };

  const toggleActive = async (offer) => {
    try {
      await base44.entities.Offer.update(offer.id, { active: !offer.active });
      setOffers((prev) => prev.map((o) => (o.id === offer.id ? { ...o, active: !o.active } : o)));
    } catch (e) {}
  };

  const handleSendToSubscribers = async (offer) => {
    if (!confirm(`¿Enviar la oferta "${offer.title}" a ${subscribers.length} suscriptores activos?`)) return;
    setSending(offer.id);
    setSendResult(null);

    const emailBody = `
      <div style="font-family: Inter, Arial, sans-serif; color: #0F1F1A; max-width: 600px; margin: auto; padding: 24px;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-family: Georgia, serif; color: #2A5B5F; font-size: 28px; margin-bottom: 4px;">Casa<span style="color: #7BAFA8;">Carrillo</span></h1>
          <p style="color: #0F1F1A; opacity: 0.4; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Oferta especial</p>
        </div>
        <h2 style="color: #0F1F1A; font-size: 22px; margin-bottom: 16px;">${offer.title}</h2>
        <p style="color: #0F1F1A; opacity: 0.7; line-height: 1.7; margin-bottom: 24px;">${offer.description}</p>
        <div style="background: #7BAFA8; color: #0F1F1A; padding: 16px 24px; border-radius: 8px; text-align: center; margin-bottom: 24px;">
          <p style="font-size: 14px; margin-bottom: 4px;">Descuento</p>
          <p style="font-size: 28px; font-weight: 700; margin: 0;">${offer.discount_value}${DISCOUNT_LABEL[offer.discount_type] === '%' ? '%' : ' ' + DISCOUNT_LABEL[offer.discount_type]}</p>
          ${offer.promo_code ? `<p style="font-size: 12px; margin-top: 8px;">Código: <strong>${offer.promo_code}</strong></p>` : ''}
        </div>
        <p style="color: #0F1F1A; opacity: 0.5; font-size: 13px;">
          Válido del ${new Date(offer.valid_from).toLocaleDateString('es-CR')} al ${new Date(offer.valid_until).toLocaleDateString('es-CR')} · ${PROPERTY_LABEL[offer.property]}
        </p>
        <div style="text-align: center; margin-top: 32px;">
          <a href="https://casacarrillo.com" style="display: inline-block; background: #2A5B5F; color: #FBFAF8; padding: 12px 32px; border-radius: 6px; text-decoration: none; font-size: 14px;">Reservar ahora</a>
        </div>
        <p style="margin-top: 40px; font-size: 11px; color: #0F1F1A; opacity: 0.3; text-align: center;">Recibes este correo por ser parte del Club CasaCarrillo.</p>
      </div>
    `;

    let sent = 0;
    let failed = 0;
    for (const sub of subscribers) {
      try {
        await base44.integrations.Core.SendEmail({
          to: sub.email,
          subject: `🌴 ${offer.title} — Oferta especial CasaCarrillo`,
          body: emailBody,
        });
        sent++;
      } catch (e) {
        failed++;
      }
    }
    setSendResult({ offerId: offer.id, sent, failed, total: subscribers.length });
    setSending(null);
  };

  const handleShareWhatsApp = (offer) => {
    const lines = [
      `🌴 *${offer.title}*`,
      ``,
      offer.description,
      ``,
      `🎁 Descuento: ${offer.discount_value}${DISCOUNT_LABEL[offer.discount_type] === '%' ? '%' : ' ' + DISCOUNT_LABEL[offer.discount_type]}`,
      offer.promo_code ? `🔖 Código: *${offer.promo_code}*` : null,
      `📍 ${PROPERTY_LABEL[offer.property]}`,
      `📅 Válido: ${new Date(offer.valid_from).toLocaleDateString('es-CR')} → ${new Date(offer.valid_until).toLocaleDateString('es-CR')}`,
      ``,
      `Reserva en casacarrillo.com`,
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const isExpired = (offer) => offer.valid_until && new Date(offer.valid_until) < new Date();

  if (editing) {
    return (
      <div className="bg-white border border-[#0F1F1A]/10 rounded-lg p-5 md:p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading text-xl text-[#0F1F1A]">
            {editing.id ? 'Editar oferta' : 'Nueva oferta'}
          </h3>
          <button onClick={() => setEditing(null)} className="text-[#0F1F1A]/40 hover:text-[#0F1F1A]">
            <X size={20} />
          </button>
        </div>

        {error && <p className="text-red-500 text-sm mb-4 bg-red-50 rounded p-2">{error}</p>}

        <div className="space-y-4">
          <div>
            <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Título</label>
            <input
              type="text"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Ej: 20% de descuento en temporada verde"
              className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
            />
          </div>

          <div>
            <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Descripción</label>
            <textarea
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              rows={3}
              placeholder="Describe la promoción que verán los suscriptores..."
              className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F] resize-none"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Tipo de descuento</label>
              <select
                value={editing.discount_type}
                onChange={(e) => setEditing({ ...editing, discount_type: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              >
                <option value="percent">Porcentaje (%)</option>
                <option value="fixed">Monto fijo (USD)</option>
                <option value="nights">Noches gratis</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Valor</label>
              <input
                type="number"
                value={editing.discount_value || 0}
                onChange={(e) => setEditing({ ...editing, discount_value: Number(e.target.value) })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Propiedad</label>
              <select
                value={editing.property}
                onChange={(e) => setEditing({ ...editing, property: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              >
                <option value="both">Ambas</option>
                <option value="barra_honda">Barra Honda</option>
                <option value="casa_carrillo">Casa Carrillo</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Código promocional</label>
              <input
                type="text"
                value={editing.promo_code || ''}
                onChange={(e) => setEditing({ ...editing, promo_code: e.target.value.toUpperCase() })}
                placeholder="VERANO15"
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Válido desde</label>
              <input
                type="date"
                value={editing.valid_from || ''}
                onChange={(e) => setEditing({ ...editing, valid_from: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Válido hasta</label>
              <input
                type="date"
                value={editing.valid_until || ''}
                onChange={(e) => setEditing({ ...editing, valid_until: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-[#0F1F1A]/70 cursor-pointer">
            <input
              type="checkbox"
              checked={!!editing.active}
              onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
              className="w-4 h-4 accent-[#2A5B5F]"
            />
            Oferta activa
          </label>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setEditing(null)}
              className="px-5 py-2.5 border border-[#0F1F1A]/15 text-[#0F1F1A] text-sm rounded hover:bg-[#FBFAF8] transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 px-5 py-2.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm rounded hover:bg-[#1f4749] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : null}
              {editing.id ? 'Guardar cambios' : 'Crear oferta'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 size={24} className="animate-spin text-[#2A5B5F]" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm text-[#0F1F1A]/50">{offers.length} oferta(s) · {subscribers.length} suscriptores activos</p>
        </div>
        <button
          onClick={() => setEditing({ ...EMPTY })}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#2A5B5F] text-[#FBFAF8] text-sm rounded hover:bg-[#1f4749] transition-colors"
        >
          <Plus size={16} /> Nueva oferta
        </button>
      </div>

      {sendResult && (
        <div className="mb-5 p-4 bg-[#7BAFA8]/10 border border-[#7BAFA8]/30 rounded-lg flex items-start gap-3">
          <Check size={18} className="text-[#2A5B5F] mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="text-[#0F1F1A] font-medium">
              Envío completado: {sendResult.sent} enviado(s) de {sendResult.total}
            </p>
            {sendResult.failed > 0 && (
              <p className="text-[#0F1F1A]/50 text-xs mt-1">
                {sendResult.failed} no recibieron el correo (posiblemente no son usuarios registrados en la plataforma).
              </p>
            )}
            <button onClick={() => setSendResult(null)} className="text-xs text-[#2A5B5F] underline mt-1">Cerrar</button>
          </div>
        </div>
      )}

      {offers.length === 0 ? (
        <p className="text-center text-[#0F1F1A]/50 py-12">Aún no hay ofertas. Crea la primera promoción.</p>
      ) : (
        <div className="space-y-3">
          {offers.map((offer) => {
            const expired = isExpired(offer);
            return (
              <div key={offer.id} className="bg-white border border-[#0F1F1A]/10 rounded-lg p-4 md:p-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading text-lg text-[#0F1F1A]">{offer.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        !offer.active ? 'bg-[#0F1F1A]/8 text-[#0F1F1A]/40' : expired ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-700'
                      }`}>
                        {!offer.active ? 'Inactiva' : expired ? 'Vencida' : 'Activa'}
                      </span>
                      {offer.promo_code && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#2A5B5F] bg-[#2A5B5F]/8 px-2 py-0.5 rounded-full">
                          <Tag size={10} /> {offer.promo_code}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#0F1F1A]/60">{offer.description}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#0F1F1A]/45">
                      <span className="flex items-center gap-1">
                        <Percent size={12} /> {offer.discount_value}{DISCOUNT_LABEL[offer.discount_type] === '%' ? '%' : ' ' + DISCOUNT_LABEL[offer.discount_type]}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {new Date(offer.valid_from).toLocaleDateString('es-CR')} → {new Date(offer.valid_until).toLocaleDateString('es-CR')}
                      </span>
                      <span>{PROPERTY_LABEL[offer.property]}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0 flex-wrap">
                    <button
                      onClick={() => handleSendToSubscribers(offer)}
                      disabled={sending === offer.id}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs bg-[#2A5B5F] text-[#FBFAF8] rounded hover:bg-[#1f4749] disabled:opacity-50 transition-colors"
                    >
                      {sending === offer.id ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                      Por correo
                    </button>
                    <button
                      onClick={() => handleShareWhatsApp(offer)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs bg-[#25D366] text-white rounded hover:bg-[#1ebe5d] transition-colors"
                    >
                      <MessageCircle size={14} />
                      Por WhatsApp
                    </button>
                    <button
                      onClick={() => toggleActive(offer)}
                      className="px-3 py-2 text-xs border border-[#0F1F1A]/15 text-[#0F1F1A]/60 rounded hover:bg-[#FBFAF8] transition-colors"
                    >
                      {offer.active ? 'Desactivar' : 'Activar'}
                    </button>
                    <button
                      onClick={() => setEditing({ ...offer })}
                      className="p-2 text-[#0F1F1A]/50 hover:text-[#2A5B5F] hover:bg-[#2A5B5F]/8 rounded transition-colors"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(offer.id)}
                      className="p-2 text-[#0F1F1A]/50 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}