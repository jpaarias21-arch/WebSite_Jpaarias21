// @ts-nocheck
import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Loader2, Eye, EyeOff } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const CATEGORIES = [
  { value: 'consejos', label: 'Consejos' },
  { value: 'mejor-epoca', label: 'Mejor época' },
  { value: 'recomendaciones', label: 'Recomendaciones' },
  { value: 'experiencias', label: 'Experiencias' },
];

const EMPTY = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'consejos',
  cover_image: '',
  read_time: 5,
  author: 'Equipo CasaCarrillo',
  featured: false,
  published: true,
};

const slugify = (s) =>
  s.toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 60);

export default function BlogEditor() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await base44.entities.BlogPost.list('-created_date', 200);
      setPosts(data);
    } catch (e) {}
    setLoading(false);
  };

  const handleSave = async () => {
    setError('');
    if (!editing.title || !editing.slug || !editing.excerpt || !editing.content) {
      setError('Título, slug, resumen y contenido son obligatorios.');
      return;
    }
    setSaving(true);
    try {
      if (editing.id) {
        const { id, created_date, updated_date, created_by_id, ...payload } = editing;
        await base44.entities.BlogPost.update(id, payload);
      } else {
        const { id, created_date, updated_date, created_by_id, ...payload } = editing;
        await base44.entities.BlogPost.create(payload);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError('No se pudo guardar. Verifica los campos.');
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este artículo permanentemente?')) return;
    try {
      await base44.entities.BlogPost.delete(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {}
  };

  const startNew = () => setEditing({ ...EMPTY });
  const startEdit = (post) => setEditing({ ...post });

  if (editing) {
    return (
      <div className="bg-white border border-[#0F1F1A]/10 rounded-lg p-5 md:p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading text-xl text-[#0F1F1A]">
            {editing.id ? 'Editar artículo' : 'Nuevo artículo'}
          </h3>
          <button onClick={() => setEditing(null)} className="text-[#0F1F1A]/40 hover:text-[#0F1F1A]">
            <X size={20} />
          </button>
        </div>

        {error && <p className="text-red-500 text-sm mb-4 bg-red-50 rounded p-2">{error}</p>}

        <div className="space-y-4">
          <div>
            <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Título</label>
            <input
              type="text"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })}
              className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Slug (URL)</label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Categoría</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              >
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Resumen</label>
            <textarea
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              rows={2}
              className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F] resize-none"
            />
          </div>

          <div>
            <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Contenido (Markdown)</label>
            <textarea
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              rows={12}
              className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm font-mono focus:outline-none focus:border-[#2A5B5F] resize-y"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Imagen de portada (URL)</label>
              <input
                type="text"
                value={editing.cover_image || ''}
                onChange={(e) => setEditing({ ...editing, cover_image: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Autor</label>
              <input
                type="text"
                value={editing.author || ''}
                onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Minutos de lectura</label>
              <input
                type="number"
                value={editing.read_time || 5}
                onChange={(e) => setEditing({ ...editing, read_time: Number(e.target.value) })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div className="flex items-end gap-4 pb-1">
              <label className="flex items-center gap-2 text-sm text-[#0F1F1A]/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  className="w-4 h-4 accent-[#2A5B5F]"
                />
                Destacado
              </label>
              <label className="flex items-center gap-2 text-sm text-[#0F1F1A]/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="w-4 h-4 accent-[#2A5B5F]"
                />
                Publicado
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setEditing(null)}
              className="px-5 py-2.5 border border-[#0F1F1A]/15 text-[#0F1F1A] text-sm rounded hover:bg-[#FBFAF8] transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 px-5 py-2.5 bg-[#2A5B5F] text-[#FBFAF8] text-sm rounded hover:bg-[#1f4749] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : null}
              {editing.id ? 'Guardar cambios' : 'Crear artículo'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 size={24} className="animate-spin text-[#2A5B5F]" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-[#0F1F1A]/50">{posts.length} artículo(s)</p>
        <button
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#2A5B5F] text-[#FBFAF8] text-sm rounded hover:bg-[#1f4749] transition-colors"
        >
          <Plus size={16} /> Nuevo artículo
        </button>
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-[#0F1F1A]/50 py-12">Aún no hay artículos. Crea el primero.</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="bg-white border border-[#0F1F1A]/10 rounded-lg p-4 flex items-center gap-4">
              {post.cover_image ? (
                <img src={post.cover_image} alt="" className="w-14 h-14 rounded object-cover shrink-0" />
              ) : (
                <div className="w-14 h-14 rounded bg-[#E8E2D6] shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-heading text-lg text-[#0F1F1A] truncate">{post.title}</h3>
                  {!post.published && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#0F1F1A]/40">
                      <EyeOff size={12} /> Borrador
                    </span>
                  )}
                  {post.featured && (
                    <span className="text-xs text-[#2A5B5F] bg-[#2A5B5F]/10 px-2 py-0.5 rounded-full">Destacado</span>
                  )}
                </div>
                <p className="text-xs text-[#0F1F1A]/50 truncate">/blog/{post.slug} · {post.read_time} min</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => startEdit(post)}
                  className="p-2 text-[#0F1F1A]/50 hover:text-[#2A5B5F] hover:bg-[#2A5B5F]/8 rounded transition-colors"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="p-2 text-[#0F1F1A]/50 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}