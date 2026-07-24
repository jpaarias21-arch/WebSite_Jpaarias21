import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function BlogSection() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    base44.entities.BlogPost.filter({ published: true }, '-created_date', 3)
      .then((data) => mounted && setPosts(data))
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  return (
    <section className="bg-[#E8E2D6] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#2A5B5F] mb-3">Diario de viaje</p>
            <h2 className="font-heading text-4xl md:text-5xl text-[#0F1F1A]">
              Consejos de quien conoce Guanacaste
            </h2>
          </div>
          <p className="text-[#0F1F1A]/60 max-w-sm text-sm leading-relaxed">
            Historias, recomendaciones y secretos locales para que vivas la zona como un guanacasteco más.
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] rounded-lg bg-[#0F1F1A]/8 mb-5" />
                <div className="h-3 w-20 bg-[#0F1F1A]/8 rounded mb-3" />
                <div className="h-5 bg-[#0F1F1A]/8 rounded mb-2" />
                <div className="h-4 w-3/4 bg-[#0F1F1A]/8 rounded" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <p className="text-center text-[#0F1F1A]/50 py-12">Pronto compartiremos nuevas historias de viaje.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
                onClick={() => { window.location.href = `/blog/${post.slug}`; }}
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-5 bg-[#0F1F1A]/8">
                  {post.cover_image ? (
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#0F1F1A]/20">
                      <span className="text-5xl font-heading">C</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-[#0F1F1A]/50 mb-3">
                  <span className="uppercase tracking-wide text-[#2A5B5F]">{CATEGORY_LABEL[post.category]}</span>
                  {post.read_time && (
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {post.read_time} min
                    </span>
                  )}
                </div>
                <h3 className="font-heading text-2xl text-[#0F1F1A] mb-2 group-hover:text-[#2A5B5F] transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-sm text-[#0F1F1A]/60 leading-relaxed mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 text-sm text-[#2A5B5F] group-hover:gap-3 transition-all">
                  Leer artículo <ArrowRight size={14} />
                </span>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const CATEGORY_LABEL = {
  consejos: 'Consejos',
  'mejor-epoca': 'Mejor época',
  recomendaciones: 'Recomendaciones',
  experiencias: 'Experiencias',
};