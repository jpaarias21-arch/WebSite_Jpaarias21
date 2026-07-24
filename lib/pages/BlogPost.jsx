import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { base44 } from '@/api/base44Client';

const CATEGORY_LABEL = {
  consejos: 'Consejos',
  'mejor-epoca': 'Mejor época',
  recomendaciones: 'Recomendaciones',
  experiencias: 'Experiencias',
};

const formatDate = (d) => d ? new Date(d).toLocaleDateString('es-CR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    base44.entities.BlogPost.filter({ slug, published: true }, '-created_date', 1)
      .then((data) => {
        if (!mounted) return;
        if (data && data.length > 0) {
          setPost(data[0]);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => mounted && setNotFound(true))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBFAF8] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#E8E2D6] border-t-[#2A5B5F] rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="min-h-screen bg-[#FBFAF8] flex flex-col items-center justify-center">
        <p className="font-heading text-3xl text-[#0F1F1A] mb-4">Artículo no encontrado</p>
        <button onClick={() => navigate('/')} className="text-[#2A5B5F] underline">
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FBFAF8]">
      <Navbar />

      <article>
        {/* Hero */}
        <section className="relative h-[55vh] md:h-[65vh] overflow-hidden">
          {post.cover_image && (
            <div
              className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
              style={{ backgroundImage: `url(${post.cover_image})` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F1A]/85 via-[#0F1F1A]/40 to-[#0F1F1A]/30" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-16 max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-[#FBFAF8]/70 hover:text-[#FBFAF8] text-sm mb-6 transition-colors"
              >
                <ArrowLeft size={16} /> Volver
              </button>
              <div className="flex items-center gap-3 text-xs text-[#E8E2D6]/70 mb-4">
                <span className="uppercase tracking-[0.3em] text-[#7BAFA8]">{CATEGORY_LABEL[post.category]}</span>
                {post.read_time && (
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {post.read_time} min de lectura
                  </span>
                )}
              </div>
              <h1 className="font-heading text-4xl md:text-6xl text-[#FBFAF8] leading-tight mb-4">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-[#E8E2D6]/70">
                <span>{post.author || 'Equipo CasaCarrillo'}</span>
                {post.created_date && (
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {formatDate(post.created_date)}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            {post.excerpt && (
              <p className="font-heading text-xl md:text-2xl italic text-[#0F1F1A]/80 leading-relaxed mb-12 pb-12 border-b border-[#0F1F1A]/10">
                {post.excerpt}
              </p>
            )}
            <div className="prose-custom text-[#0F1F1A]/80 leading-relaxed text-lg [&>p]:mb-6 [&>h2]:font-heading [&>h2]:text-2xl [&>h2]:text-[#0F1F1A] [&>h2]:mt-10 [&>h2]:mb-4 [&>h3]:font-heading [&>h3]:text-xl [&>h3]:text-[#0F1F1A] [&>h3]:mt-8 [&>h3]:mb-3 [&>ul]:my-6 [&>ul]:list-disc [&>ul]:pl-6 [&>ol]:my-6 [&>ol]:list-decimal [&>ol]:pl-6 [&>li]:mb-2 [&>a]:text-[#2A5B5F] [&>a]:underline [&>blockquote]:border-l-2 [&>blockquote]:border-[#2A5B5F] [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-[#0F1F1A]/70">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </div>
        </section>
      </article>

      <Footer />
    </div>
  );
}