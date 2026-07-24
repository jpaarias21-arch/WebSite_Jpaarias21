import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CurrencySelector from '@/components/CurrencySelector';

const LINKS = [
  { label: 'Barra Honda', to: '/propiedad/barra-honda' },
  { label: 'Casa Carrillo', to: '/propiedad/casa-carrillo' },
  { label: 'Experiencia', to: '/#experiencia' },
  { label: 'Huéspedes', to: '/#testimonios' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (to) => {
    setOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 200);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(to);
    }
  };

  const handleReservar = () => {
    setOpen(false);
    const onPropertyPage = window.location.pathname.startsWith('/propiedad/');
    if (onPropertyPage) {
      document.getElementById('reserva')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/propiedad/casa-carrillo');
      setTimeout(() => document.getElementById('reserva')?.scrollIntoView({ behavior: 'smooth' }), 300);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'bg-[#0F1F1A]/90 backdrop-blur-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="font-heading text-2xl tracking-wide text-[#FBFAF8] hover:text-[#E8E2D6] transition-colors"
          >
            Casa<span className="text-[#7BAFA8]">Carrillo</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.to)}
                className="text-sm text-[#FBFAF8]/80 hover:text-[#FBFAF8] tracking-wide transition-colors"
              >
                {l.label}
              </button>
            ))}
            <div className="flex items-center gap-5">
              <CurrencySelector />
              <button
                onClick={handleReservar}
                className="px-6 py-2.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm tracking-wide hover:bg-[#1f4749] transition-colors rounded-sm"
              >
                Reservar
              </button>
            </div>
          </div>

          <button
            className="md:hidden text-[#FBFAF8]"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0F1F1A] md:hidden flex flex-col items-center justify-center gap-8"
          >
            {LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.to)}
                className="font-heading text-3xl text-[#FBFAF8]"
              >
                {l.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}