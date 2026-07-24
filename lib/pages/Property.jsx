import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, BedDouble, Bath, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PropertyGallery from '@/components/PropertyGallery';
import BookingCalendar from '@/components/BookingCalendar';
import BookingForm from '@/components/BookingForm';
import MapSection from '@/components/MapSection';
import ExperiencesSection from '@/components/ExperiencesSection';
import TravelGuide from '@/components/TravelGuide';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import { getPropertyBySlug, PROPERTIES } from '@/lib/properties';

export default function Property() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const property = getPropertyBySlug(slug);

  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0F1F1A] text-[#FBFAF8]">
        <p className="font-heading text-3xl mb-4">Propiedad no encontrada</p>
        <button onClick={() => navigate('/')} className="text-[#7BAFA8] underline">
          Volver al inicio
        </button>
      </div>
    );
  }

  const otherProperty = Object.values(PROPERTIES).find((p) => p.id !== property.id);

  return (
    <div className="bg-[#FBFAF8]">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] md:h-[90vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
          style={{ backgroundImage: `url(${property.images[0].url})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F1A]/80 via-[#0F1F1A]/20 to-[#0F1F1A]/40" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-[#FBFAF8]/70 hover:text-[#FBFAF8] text-sm mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Volver
            </button>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7BAFA8] mb-3">
              {property.chapter}
            </p>
            <h1 className="font-heading text-5xl md:text-7xl text-[#FBFAF8] mb-3">
              {property.name}
            </h1>
            <p className="text-lg text-[#E8E2D6]/80">{property.location}</p>
          </motion.div>
        </div>
      </section>

      {/* Description + Specs */}
      <section className="bg-[#FBFAF8] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-4 md:gap-8 mb-12 pb-12 border-b border-[#0F1F1A]/10">
            {[
              { icon: Users, label: 'Huéspedes', val: property.specs.capacity },
              { icon: BedDouble, label: 'Habitaciones', val: property.specs.bedrooms },
              { icon: Bath, label: 'Baños', val: property.specs.baths },
            ].map((s, i) => (
              <div key={i} className="text-center md:text-left">
                <s.icon size={24} className="text-[#2A5B5F] mx-auto md:mx-0 mb-2" />
                <p className="font-heading text-2xl md:text-3xl text-[#0F1F1A]">{s.val}</p>
                <p className="text-xs text-[#0F1F1A]/50 uppercase tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xl md:text-2xl font-heading italic text-[#0F1F1A] leading-relaxed mb-8">
            {property.shortDesc}
          </p>
          <p className="text-[#0F1F1A]/70 leading-relaxed text-lg">
            {property.description}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {property.amenities.map((a) => (
              <div key={a} className="flex items-start gap-2 text-sm text-[#0F1F1A]/60">
                <Check size={16} className="text-[#2A5B5F] mt-0.5 shrink-0" />
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <PropertyGallery images={property.images} />

      {/* Experiences */}
      <ExperiencesSection />

      {/* Travel Guide */}
      <TravelGuide />

      {/* Booking */}
      <section id="reserva" className="bg-[#E8E2D6] py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Reservas</p>
            <h2 className="font-heading text-4xl md:text-5xl text-[#0F1F1A]">
              Reserva tu estancia
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-0 shadow-2xl rounded-lg overflow-hidden">
            <BookingCalendar
              propertyId={property.id}
              checkIn={checkIn}
              checkOut={checkOut}
              setCheckIn={setCheckIn}
              setCheckOut={setCheckOut}
            />
            <BookingForm
              property={property}
              checkIn={checkIn}
              checkOut={checkOut}
              adults={adults}
              setAdults={setAdults}
              children={children}
              setChildren={setChildren}
            />
          </div>
        </div>
      </section>

      {/* Map */}
      <MapSection property={property} />

      {/* FAQ */}
      <FAQSection />

      {/* Cross-link to other property */}
      <section className="bg-[#0F1F1A] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#7BAFA8] mb-4">
            El otro santuario
          </p>
          <h2 className="font-heading text-3xl md:text-5xl text-[#FBFAF8] mb-6">
            {otherProperty.name}
          </h2>
          <p className="text-[#E8E2D6]/60 mb-8 max-w-xl mx-auto">{otherProperty.shortDesc}</p>
          <button
            onClick={() => navigate(`/propiedad/${otherProperty.slug}`)}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm tracking-wide rounded hover:bg-[#1f4749] transition-colors"
          >
            Descubrir {otherProperty.name}
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}