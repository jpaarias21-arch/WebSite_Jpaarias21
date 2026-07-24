import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Lock, CalendarDays, FileText, MapPinned, Mail, Tag } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SubscriberExport from '@/components/admin/SubscriberExport';
import BookingsSummary from '@/components/admin/BookingsSummary';
import BlogEditor from '@/components/admin/BlogEditor';
import TravelGuideEditor from '@/components/admin/TravelGuideEditor';
import OfferManager from '@/components/admin/OfferManager';

const TABS = [
  { key: 'bookings', label: 'Reservas', icon: CalendarDays },
  { key: 'blog', label: 'Blog', icon: FileText },
  { key: 'guide', label: 'Guía del Viajero', icon: MapPinned },
  { key: 'offers', label: 'Ofertas', icon: Tag },
  { key: 'subscribers', label: 'Suscriptores', icon: Mail },
];

export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('bookings');
  const navigate = useNavigate();

  useEffect(() => {
    const check = async () => {
      try {
        const me = await base44.auth.me();
        setUser(me);
      } catch (e) {}
      setLoading(false);
    };
    check();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBFAF8]">
        <Loader2 size={28} className="animate-spin text-[#2A5B5F]" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FBFAF8] text-center px-6">
        <Lock size={32} className="text-[#2A5B5F] mb-4" />
        <h1 className="font-heading text-3xl text-[#0F1F1A] mb-2">Acceso restringido</h1>
        <p className="text-[#0F1F1A]/60 mb-6">Solo administradores pueden ver esta sección.</p>
        <button onClick={() => navigate('/')} className="text-[#2A5B5F] underline">
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFAF8]">
      <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
        <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-2">Panel de administración</p>
        <h1 className="font-heading text-4xl text-[#0F1F1A] mb-8">CasaCarrillo · Admin</h1>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-[#0F1F1A]/10 overflow-x-auto scrollbar-hide">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap border-b-2 transition-colors ${
                tab === t.key
                  ? 'border-[#2A5B5F] text-[#2A5B5F]'
                  : 'border-transparent text-[#0F1F1A]/50 hover:text-[#0F1F1A]'
              }`}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === 'bookings' && <BookingsSummary />}
        {tab === 'blog' && <BlogEditor />}
        {tab === 'guide' && <TravelGuideEditor />}
        {tab === 'offers' && <OfferManager />}
        {tab === 'subscribers' && <SubscriberExport />}
      </div>
    </div>
  );
}