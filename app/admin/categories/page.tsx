'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CategoryType } from '@/lib/types';
import AdminAuth from '@/components/AdminAuth';
import { Plus, Edit2, Trash2, Loader2, X, Save } from 'lucide-react';

function CategoriesContent() {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<CategoryType | null>(null);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    image: '',
    description: '',
    order: 0,
    isActive: true,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories?includeInactive=true');
      const data = await res.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const url = '/api/categories';
      const method = editing ? 'PUT' : 'POST';
      const body = editing ? { ...formData, _id: editing._id } : formData;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (data.success) {
        fetchCategories();
        resetForm();
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Error al guardar categoría');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar esta categoría?')) return;

    try {
      const res = await fetch(`/api/categories?id=${id}`, { method: 'DELETE' });
      const data = await res.json();

      if (data.success) {
        setCategories(categories.filter(c => c._id !== id));
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Error al eliminar categoría');
    }
  };

  const startEditing = (category: CategoryType) => {
    setEditing(category);
    setCreating(false);
    setFormData({
      name: category.name,
      slug: category.slug,
      image: category.image,
      description: category.description || '',
      order: category.order,
      isActive: category.isActive,
    });
  };

  const startCreating = () => {
    setCreating(true);
    setEditing(null);
    setFormData({
      name: '',
      slug: '',
      image: '',
      description: '',
      order: categories.length,
      isActive: true,
    });
  };

  const resetForm = () => {
    setEditing(null);
    setCreating(false);
    setFormData({
      name: '',
      slug: '',
      image: '',
      description: '',
      order: 0,
      isActive: true,
    });
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  return (
    <div className="min-h-screen bg-dark-950 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wider">
              Categorías
            </h1>
            <p className="text-dark-400 mt-1">
              Gestiona las categorías del catálogo
            </p>
          </div>
          <button
            onClick={startCreating}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-dark-900 font-bold rounded-xl hover:bg-dark-100 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nueva Categoría
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Categories List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
            ) : (
              <div className="space-y-4">
                {categories.map((category) => (
                  <div
                    key={category._id}
                    className={`bg-dark-900 rounded-xl p-4 border transition-colors ${
                      editing?._id === category._id
                        ? 'border-white'
                        : 'border-dark-800 hover:border-dark-700'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-dark-800 flex-shrink-0">
                        {category.image && (
                          <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-white font-semibold truncate">
                            {category.name}
                          </h3>
                          {!category.isActive && (
                            <span className="px-2 py-0.5 bg-dark-700 text-dark-400 text-xs rounded">
                              Inactiva
                            </span>
                          )}
                        </div>
                        <p className="text-dark-400 text-sm">/{category.slug}</p>
                        {category.description && (
                          <p className="text-dark-500 text-sm truncate">
                            {category.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEditing(category)}
                          className="p-2 bg-dark-800 text-white rounded-lg hover:bg-dark-700 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(category._id)}
                          className="p-2 bg-dark-800 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {categories.length === 0 && (
                  <div className="text-center py-12 text-dark-400">
                    No hay categorías. Crea la primera.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Form */}
          {(creating || editing) && (
            <div className="lg:col-span-1">
              <div className="bg-dark-900 rounded-xl p-6 border border-dark-800 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white font-semibold">
                    {editing ? 'Editar Categoría' : 'Nueva Categoría'}
                  </h3>
                  <button
                    onClick={resetForm}
                    className="p-1 text-dark-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-dark-300 text-sm mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          name: e.target.value,
                          slug: formData.slug || generateSlug(e.target.value),
                        });
                      }}
                      required
                      className="input"
                      placeholder="Ej: Camisetas"
                    />
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm mb-2">
                      Slug
                    </label>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="input"
                      placeholder="camisetas"
                    />
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm mb-2">
                      Imagen URL
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="input"
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm mb-2">
                      Descripción
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={2}
                      className="input resize-none"
                      placeholder="Descripción corta..."
                    />
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm mb-2">
                      Orden
                    </label>
                    <input
                      type="number"
                      value={formData.order}
                      onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                      className="input"
                      min="0"
                    />
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                      className="w-4 h-4 rounded bg-dark-800 border-dark-700"
                    />
                    <span className="text-white text-sm">Categoría activa</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3 bg-white text-dark-900 font-bold rounded-xl hover:bg-dark-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    {editing ? 'Actualizar' : 'Crear'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Back Link */}
        <div className="mt-8">
          <Link
            href="/admin"
            className="text-dark-400 hover:text-white transition-colors"
          >
            ← Volver al panel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CategoriesAdminPage() {
  return (
    <AdminAuth>
      <CategoriesContent />
    </AdminAuth>
  );
}