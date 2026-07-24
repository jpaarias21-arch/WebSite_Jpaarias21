import { useNavigate } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Gift } from 'lucide-react';
import SubscriberForm from '@/components/SubscriberForm';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#0F1F1A] text-[#E8E2D6] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Subscription banner */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 pb-16 border-b border-[#E8E2D6]/10 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Gift size={18} className="text-[#7BAFA8]" />
              <p className="text-xs uppercase tracking-[0.3em] text-[#7BAFA8]">Club CasaCarrillo</p>
            </div>
            <h3 className="font-heading text-3xl md:text-4xl text-[#FBFAF8] mb-3 leading-tight">
              Ofertas especiales y un regalo en tu cumpleaños
            </h3>
            <p className="text-sm text-[#E8E2D6]/60 leading-relaxed max-w-md">
              Únete a nuestro club y recibe promociones exclusivas, novedades y una sorpresa en tu día.
              Sin spam, prometido.
            </p>
          </div>
          <SubscriberForm />
        </div>

        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-heading text-3xl text-[#FBFAF8] mb-4">
              Casa<span className="text-[#7BAFA8]">Carrillo</span>
            </h3>
            <p className="text-sm text-[#E8E2D6]/60 leading-relaxed max-w-sm">
              Dos santuarios en Guanacaste, Costa Rica. Barra Honda y Playa Carrillo.
              Diseñados para quien busca el silencio que solo la naturaleza puede dar.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#E8E2D6]/20 flex items-center justify-center hover:bg-[#2A5B5F] hover:border-[#2A5B5F] transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#E8E2D6]/20 flex items-center justify-center hover:bg-[#2A5B5F] hover:border-[#2A5B5F] transition-colors">
                <Facebook size={16} />
              </a>
              <a href="mailto:hola@casacarrillo.com" className="w-10 h-10 rounded-full border border-[#E8E2D6]/20 flex items-center justify-center hover:bg-[#2A5B5F] hover:border-[#2A5B5F] transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#7BAFA8] mb-4">Propiedades</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => navigate('/propiedad/barra-honda')} className="hover:text-[#FBFAF8] transition-colors text-left">
                  Barra Honda
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/propiedad/casa-carrillo')} className="hover:text-[#FBFAF8] transition-colors text-left">
                  Casa Carrillo
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#7BAFA8] mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-[#E8E2D6]/60">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Guanacaste, Costa Rica</span>
              </li>
              <li>Danny Gómez</li>
              <li>
                <a href="tel:+50689806006" className="hover:text-[#FBFAF8] transition-colors">
                  +506 8980 6006
                </a>
              </li>
              <li>hola@casacarrillo.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E8E2D6]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#E8E2D6]/40">
          <p>© {new Date().getFullYear()} CasaCarrillo.com — Todos los derechos reservados.</p>
          <p>Calendario sincronizado con Airbnb &amp; Booking.com</p>
        </div>
      </div>
    </footer>
  );
}