import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const customIcon = L.divIcon({
  className: '',
  html: `
    <div style="position: relative; display: flex; align-items: center; justify-content: center;">
      <span style="position: absolute; width: 40px; height: 40px; border-radius: 9999px; background: rgba(42,91,95,0.3); animation: pulse 2s cubic-bezier(0.4,0,0.6,1) infinite;"></span>
      <span style="position: relative; display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 9999px; background: #2A5B5F; border: 3px solid #FBFAF8; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FBFAF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </span>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

export default function MapSection({ property }) {
  const { coords, highlights, location } = property;
  const mapsUrl = `https://www.google.com/maps?q=${coords.lat},${coords.lng}`;

  return (
    <section className="bg-[#E8E2D6] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-4">Ubicación</p>
            <h2 className="font-heading text-4xl md:text-5xl text-[#0F1F1A] mb-4">
              {location}
            </h2>
            <p className="text-[#0F1F1A]/60 leading-relaxed mb-8">
              Coord. {coords.lat.toFixed(4)}°, {coords.lng.toFixed(4)}° — en el corazón de
              Guanacaste, accesible y rodeado de naturaleza virgen.
            </p>
            <div className="space-y-5">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border-l-2 border-[#2A5B5F] pl-4"
                >
                  <h4 className="font-medium text-[#0F1F1A]">{h.title}</h4>
                  <p className="text-sm text-[#0F1F1A]/50">{h.desc}</p>
                </motion.div>
              ))}
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 text-sm text-[#2A5B5F] hover:text-[#0F1F1A] transition-colors"
            >
              <Navigation size={16} />
              Cómo llegar
            </a>
          </div>

          <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
            <MapContainer
              center={[coords.lat, coords.lng]}
              zoom={13}
              scrollWheelZoom={false}
              style={{ width: '100%', height: '100%' }}
              className="z-0"
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
              />
              <Marker position={[coords.lat, coords.lng]} icon={customIcon}>
                <Popup>
                  <div style={{ fontFamily: 'Inter, sans-serif' }}>
                    <p style={{ fontWeight: 600, margin: 0 }}>{property.name}</p>
                    <p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>{location}</p>
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#2A5B5F', display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                      Ver en Google Maps <ExternalLink size={12} />
                    </a>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 px-4 py-3 rounded-lg bg-[#0F1F1A]/85 backdrop-blur-sm z-[1000] pointer-events-none">
              <MapPin size={16} className="text-[#7BAFA8] shrink-0" />
              <div className="min-w-0">
                <p className="font-heading text-[#FBFAF8] text-sm leading-tight truncate">{property.name}</p>
                <p className="text-[#E8E2D6]/60 text-xs leading-tight truncate">{location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}