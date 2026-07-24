import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function GalleryImage({ image, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const isWide = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${
        isWide ? 'h-[70vh] md:h-[85vh]' : 'h-[50vh] md:h-[60vh]'
      }`}
    >
      <motion.img
        src={image.url}
        alt={image.alt}
        style={{ y }}
        className="absolute inset-0 w-full h-[115%] object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
        <p className="font-heading text-2xl md:text-3xl text-[#FBFAF8] italic">
          {image.caption}
        </p>
      </div>
      <div className="absolute top-6 right-8 text-[#FBFAF8]/40 text-sm font-mono">
        {String(index + 1).padStart(2, '0')}
      </div>
    </div>
  );
}

export default function PropertyGallery({ images }) {
  return (
    <section className="bg-[#0F1F1A]">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7BAFA8] mb-3">
              Galería
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-[#FBFAF8]">
              Una experiencia visual
            </h2>
          </div>
          <p className="hidden md:block text-sm text-[#E8E2D6]/50 max-w-xs">
            Cada espacio fue diseñado para sentir la textura de Guanacaste.
          </p>
        </div>
      </div>
      <div className="flex flex-col">
        {images.map((img, i) => (
          <GalleryImage key={i} image={img} index={i} />
        ))}
      </div>
    </section>
  );
}