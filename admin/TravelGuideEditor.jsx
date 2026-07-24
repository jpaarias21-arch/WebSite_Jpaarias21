import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Loader2, ArrowUp, ArrowDown } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const CATEGORIES = [
  { value: 'restaurants', label: 'Restaurantes' },
  { value: 'beaches', label: 'Playas' },
  { value: 'activities', label: 'Actividades' },
];

const EMPTY = {
  category: 'restaurants',
  name: '',
  type: '',
  location: '',
  distance: '',
  duration: '',
  desc: '',
  tag: '',
  order: 0,
  active: true,
};

export default function TravelGuideEditor() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [activeCat, setActiveCat] = useState('restaurants');

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await base44.entities.TravelGuideItem.list('order', 200);
      setItems(data);
    } catch (e) {}
    setLoading(false);
  };

  const handleSave = async () => {
    setError('');
    if (!editing.name || !editing.desc) {
      setError('Nombre y descripción son obligatorios.');
      return;
    }
    setSaving(true);
    try {
      if (editing.id) {
        const { id, created_date, updated_date, created_by_id, ...payload } = editing;
        await base44.entities.TravelGuideItem.update(id, payload);
      } else {
        const { id, created_date, updated_date, created_by_id, ...payload } = editing;
        await base44.entities.TravelGuideItem.create(payload);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError('No se pudo guardar.');
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este elemento de la guía?')) return;
    try {
      await base44.entities.TravelGuideItem.delete(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (e) {}
  };

  const moveOrder = async (item, direction) => {
    const newOrder = (item.order || 0) + direction;
    try {
      await base44.entities.TravelGuideItem.update(item.id, { order: newOrder });
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, order: newOrder } : i)));
    } catch (e) {}
  };

  const filtered = items.filter((i) => i.category === activeCat);

  if (editing) {
    return (
      <div className="bg-white border border-[#0F1F1A]/10 rounded-lg p-5 md:p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading text-xl text-[#0F1F1A]">
            {editing.id ? 'Editar elemento' : 'Nuevo elemento'}
          </h3>
          <button onClick={() => setEditing(null)} className="text-[#0F1F1A]/40 hover:text-[#0F1F1A]">
            <X size={20} />
          </button>
        </div>

        {error && <p className="text-red-500 text-sm mb-4 bg-red-50 rounded p-2">{error}</p>}

        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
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
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Nombre</label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Descripción</label>
            <textarea
              value={editing.desc}
              onChange={(e) => setEditing({ ...editing, desc: e.target.value })}
              rows={3}
              className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F] resize-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {editing.category === 'restaurants' && (
              <div>
                <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Tipo</label>
                <input
                  type="text"
                  value={editing.type || ''}
                  onChange={(e) => setEditing({ ...editing, type: e.target.value })}
                  placeholder="Ej: Mariscos"
                  className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
                />
              </div>
            )}
            {editing.category === 'beaches' && (
              <div>
                <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Etiqueta</label>
                <input
                  type="text"
                  value={editing.tag || ''}
                  onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
                  placeholder="Ej: Frente a Casa Carrillo"
                  className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
                />
              </div>
            )}
            {editing.category === 'activities' && (
              <div>
                <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Duración</label>
                <input
                  type="text"
                  value={editing.duration || ''}
                  onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                  placeholder="Ej: Medio día"
                  className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
                />
              </div>
            )}
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Ubicación</label>
              <input
                type="text"
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                placeholder="Ej: Playa Carrillo"
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Distancia</label>
              <input
                type="text"
                value={editing.distance || ''}
                onChange={(e) => setEditing({ ...editing, distance: e.target.value })}
                placeholder="Ej: 20 min de Barra Honda"
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
            <div>
              <label className="text-xs text-[#0F1F1A]/50 mb-1 block">Orden</label>
              <input
                type="number"
                value={editing.order || 0}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="w-full px-3 py-2.5 bg-[#FBFAF8] border border-[#0F1F1A]/15 rounded text-sm focus:outline-none focus:border-[#2A5B5F]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-[#0F1F1A]/70 cursor-pointer">
            <input
              type="checkbox"
              checked={!!editing.active}
              onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
              className="w-4 h-4 accent-[#2A5B5F]"
            />
            Visible en el sitio
          </label>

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
              Guardar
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
      <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
        <div className="flex gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setActiveCat(c.value)}
              className={`px-4 py-2 rounded text-sm transition-colors ${
                activeCat === c.value
                  ? 'bg-[#2A5B5F] text-[#FBFAF8]'
                  : 'bg-white border border-[#0F1F1A]/10 text-[#0F1F1A]/60 hover:border-[#2A5B5F]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setEditing({ ...EMPTY, category: activeCat })}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#2A5B5F] text-[#FBFAF8] text-sm rounded hover:bg-[#1f4749] transition-colors"
        >
          <Plus size={16} /> Añadir
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-[#0F1F1A]/50 py-12">No hay elementos en esta categoría.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="bg-white border border-[#0F1F1A]/10 rounded-lg p-4 flex items-start gap-4">
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  onClick={() => moveOrder(item, -1)}
                  className="p-1 text-[#0F1F1A]/30 hover:text-[#2A5B5F] transition-colors"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  onClick={() => moveOrder(item, 1)}
                  className="p-1 text-[#0F1F1A]/30 hover:text-[#2A5B5F] transition-colors"
                >
                  <ArrowDown size={14} />
                </button>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-heading text-lg text-[#0F1F1A]">{item.name}</h3>
                  {!item.active && (
                    <span className="text-xs text-[#0F1F1A]/40 bg-[#0F1F1A]/5 px-2 py-0.5 rounded-full">Oculto</span>
                  )}
                  {item.type && <span className="text-xs text-[#2A5B5F] bg-[#2A5B5F]/8 px-2 py-0.5 rounded-full">{item.type}</span>}
                  {item.tag && <span className="text-xs text-[#2A5B5F] bg-[#2A5B5F]/8 px-2 py-0.5 rounded-full">{item.tag}</span>}
                </div>
                <p className="text-sm text-[#0F1F1A]/60 mt-1">{item.desc}</p>
                {(item.location || item.distance || item.duration) && (
                  <p className="text-xs text-[#0F1F1A]/40 mt-1">
                    {[item.location, item.distance, item.duration].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setEditing({ ...item })}
                  className="p-2 text-[#0F1F1A]/50 hover:text-[#2A5B5F] hover:bg-[#2A5B5F]/8 rounded transition-colors"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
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