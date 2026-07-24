import { useState, useEffect } from 'react';
import { Download, Loader2, Mail, Cake, Home } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const INTEREST_LABEL = {
  barra_honda: 'Barra Honda',
  casa_carrillo: 'Casa Carrillo',
  ambas: 'Ambas',
};

const formatDate = (d) => {
  if (!d) return '—';
  const date = new Date(d);
  return date.toLocaleDateString('es-CR', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const formatDateISO = (d) => {
  if (!d) return '';
  const date = new Date(d);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export default function SubscriberExport() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Subscriber.list('-created_date', 500);
        setSubscribers(data);
      } catch (e) {
        setError('No pudimos cargar la lista de suscriptores.');
      }
      setLoading(false);
    };
    load();
  }, []);

  const exportCSV = () => {
    const headers = ['Email', 'Nombre', 'Fecha de nacimiento', 'Interés', 'Registrado el'];
    const rows = subscribers.map((s) => [
      s.email || '',
      s.name || '',
      formatDateISO(s.birth_date),
      INTEREST_LABEL[s.interest] || s.interest || '',
      formatDateISO(s.created_date),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `suscriptores-casacarrillo-${formatDateISO(new Date())}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#7BAFA8]" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-400 text-sm text-center py-20">{error}</p>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-heading text-2xl text-[#0F1F1A]">Suscriptores</h2>
          <p className="text-sm text-[#0F1F1A]/50">{subscribers.length} registros captados desde el pie de página</p>
        </div>
        <button
          onClick={exportCSV}
          disabled={subscribers.length === 0}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm font-medium rounded hover:bg-[#1f4749] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Download size={16} /> Exportar a Excel / CSV
        </button>
      </div>

      {subscribers.length === 0 ? (
        <p className="text-center text-[#0F1F1A]/50 py-16">Aún no hay suscriptores registrados.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg border border-[#0F1F1A]/8">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#E8E2D6]/50 text-left text-[#0F1F1A]/60 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 font-medium"><Mail size={12} className="inline mr-1" /> Email</th>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium"><Cake size={12} className="inline mr-1" /> Cumpleaños</th>
                <th className="px-4 py-3 font-medium"><Home size={12} className="inline mr-1" /> Interés</th>
                <th className="px-4 py-3 font-medium">Registrado</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((s) => (
                <tr key={s.id} className="border-t border-[#0F1F1A]/5 hover:bg-[#E8E2D6]/20">
                  <td className="px-4 py-3 text-[#0F1F1A]">{s.email}</td>
                  <td className="px-4 py-3 text-[#0F1F1A]/70">{s.name || '—'}</td>
                  <td className="px-4 py-3 text-[#0F1F1A]/70">{formatDate(s.birth_date)}</td>
                  <td className="px-4 py-3 text-[#0F1F1A]/70">{INTEREST_LABEL[s.interest] || s.interest}</td>
                  <td className="px-4 py-3 text-[#0F1F1A]/50">{formatDate(s.created_date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}