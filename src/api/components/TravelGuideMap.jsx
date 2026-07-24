import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Home, UtensilsCrossed, Waves, Mountain } from 'lucide-react';

const PROPERTIES = [
  { name: 'Casa Carrillo', coords: [9.8472, -85.5772], type: 'property', desc: 'Playa Carrillo — tu hogar frente al mar.' },
  { name: 'Barra Honda', coords: [10.0286, -85.3186], type: 'property', desc: 'A minutos del Parque Nacional Barra Honda.' },
];

const PLACES = [
  // Restaurants
  { name: 'Soda La Pulpería', coords: [10.2643, -85.6075], type: 'restaurant', desc: 'Comida típica en Santa Cruz.' },
  { name: 'Restaurante Olga', coords: [9.8458, -85.5790], type: 'restaurant', desc: 'Mariscos frescos frente al mar en Playa Carrillo.' },
  { name: 'La Terraza de Nicoya', coords: [9.9645, -85.4547], type: 'restaurant', desc: 'Cena con vistas a la llanura.' },
  { name: 'Soda Doña Mary', coords: [9.8821, -85.5280], type: 'restaurant', desc: 'Arroz con camarones en Sámara.' },
  // Beaches
  { name: 'Playa Carrillo', coords: [9.8435, -85.5775], type: 'beach', desc: 'Bahía protegida por palmeras.' },
  { name: 'Playa Sámara', coords: [9.8821, -85.5280], type: 'beach', desc: 'Oleaje suave, ideal para familias.' },
  { name: 'Playa Barrigona', coords: [9.8361, -85.6061], type: 'beach', desc: 'Playa solitaria para aventureros.' },
  { name: 'Playa Puerto Soley', coords: [10.0500, -85.7000], type: 'beach', desc: 'Rincón virgen al norte de la península.' },
  // Activities
  { name: 'Cuevas de Barra Honda', coords: [10.0260, -85.3180], type: 'activity', desc: 'Descenso a cavernas de piedra caliza.' },
  { name: 'Senderismo en bosque seco', coords: [10.0300, -85.3200], type: 'activity', desc: 'Senderos entre guanacastes centenarios.' },
  { name: 'Snorkel y kayak', coords: [9.8460, -85.5780], type: 'activity', desc: 'Explora la bahía de Carrillo.' },
  { name: 'Tour de pesca', coords: [9.8450, -85.5850], type: 'activity', desc: 'Salidas al amanecer desde Puerto Carrillo.' },
  { name: 'Mirador de Barra Honda', coords: [10.0275, -85.3190], type: 'activity', desc: 'Panorámica de la llanura de Guanacaste.' },
  { name: 'Clase de surf en Sámara', coords: [9.8830, -85.5270], type: 'activity', desc: 'Escuelas locales con instructores bilingües.' },
];

const TYPE_CONFIG = {
  property: { color: '#0F1F1A', icon: 'home', label: 'Apartamento' },
  restaurant: { color: '#C2410C', icon: 'fork', label: 'Restaurante' },
  beach: { color: '#2A5B5F', icon: 'wave', label: 'Playa' },
  activity: { color: '#7BAFA8', icon: 'mountain', label: 'Actividad' },
};

const iconSvg = (type) => {
  const { color, icon } = TYPE_CONFIG[type];
  const paths = {
    home: '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    fork: '<path d="M3 2v7a3 3 0 0 0 6 0V2M6 9v13M16 2c-2 0-3 2-3 5s1 4 3 4v9"/>',
    wave: '<path d="M2 6c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M2 12c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M2 18c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1"/>',
    mountain: '<path d="m8 3 4 8 5-5 5 13H2L8 3z"/>',
  };
  return L.divIcon({
    className: '',
    html: `
      <div style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9999px;background:${color};border:2px solid #FBFAF8;box-shadow:0 3px 10px rgba(0,0,0,0.35);">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FBFAF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[icon]}</svg>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
};

const ALL = [...PROPERTIES, ...PLACES];

export default function TravelGuideMap() {
  const [activeType, setActiveType] = useState('all');
  const filtered = activeType === 'all' ? ALL : ALL.filter((p) => p.type === activeType);

  // Center between the two properties
  const center = [(PROPERTIES[0].coords[0] + PROPERTIES[1].coords[0]) / 2, (PROPERTIES[0].coords[1] + PROPERTIES[1].coords[1]) / 2];

  const filters = [
    { key: 'all', label: 'Todo' },
    { key: 'property', label: 'Apartamentos' },
    { key: 'restaurant', label: 'Restaurantes' },
    { key: 'beach', label: 'Playas' },
    { key: 'activity', label: 'Actividades' },
  ];

  return (
    <section className="bg-[#E8E2D6] pb-20 md:pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Mapa interactivo</p>
            <h3 className="font-heading text-3xl md:text-4xl text-[#0F1F1A]">
              Tu zona en un solo vistazo
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveType(f.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs transition-colors ${
                  activeType === f.key ? 'bg-[#0F1F1A] text-[#FBFAF8]' : 'bg-[#0F1F1A]/8 text-[#0F1F1A]/60 hover:bg-[#0F1F1A]/15'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative aspect-[4/5] md:aspect-auto md:row-span-2 rounded-lg overflow-hidden shadow-xl min-h-[400px] md:min-h-[520px]">
            <MapContainer
              center={center}
              zoom={10}
              scrollWheelZoom={false}
              style={{ width: '100%', height: '100%' }}
              className="z-0"
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                attribution='&copy; OpenStreetMap &copy; CARTO'
              />
              {filtered.map((place, i) => (
                <Marker key={`${place.name}-${i}`} position={place.coords} icon={iconSvg(place.type)}>
                  <Popup>
                    <div style={{ fontFamily: 'Inter, sans-serif', minWidth: 160 }}>
                      <p style={{ fontWeight: 600, margin: 0, fontSize: 14, color: TYPE_CONFIG[place.type].color }}>{place.name}</p>
                      <p style={{ fontSize: 11, color: '#888', margin: '2px 0 6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{TYPE_CONFIG[place.type].label}</p>
                      <p style={{ fontSize: 12, color: '#444', margin: 0, lineHeight: 1.4 }}>{place.desc}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
            <div className="absolute top-3 left-3 z-[1000] px-3 py-1.5 rounded-full bg-[#0F1F1A]/85 backdrop-blur-sm text-[#FBFAF8] text-xs pointer-events-none">
              Guanacaste, Costa Rica
            </div>
          </div>

          <div className="md:col-span-2 grid sm:grid-cols-2 gap-3 content-start">
            {filtered.map((place, i) => (
              <motion.div
                key={place.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-start gap-3 p-4 bg-white/70 rounded-lg border border-[#0F1F1A]/8"
              >
                <div
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: TYPE_CONFIG[place.type].color }}
                >
                  {place.type === 'property' && <Home size={14} className="text-[#FBFAF8]" />}
                  {place.type === 'restaurant' && <UtensilsCrossed size={14} className="text-[#FBFAF8]" />}
                  {place.type === 'beach' && <Waves size={14} className="text-[#FBFAF8]" />}
                  {place.type === 'activity' && <Mountain size={14} className="text-[#FBFAF8]" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0F1F1A] leading-tight">{place.name}</p>
                  <p className="text-xs text-[#0F1F1A]/55 leading-snug mt-0.5">{place.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}