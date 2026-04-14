'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, X, Loader2 } from 'lucide-react';
import type { ProductFormData, CategoryType } from '@/lib/types';
import { DEFAULT_PRODUCT_FORM } from '@/lib/types/product.types';
import ImageUploader from './ImageUploader';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';
import TagInput from './TagInput';

interface ProductFormProps {
  initialData?: ProductFormData;
  productId?: string;
  isEditing?: boolean;
}

export default function ProductForm({ initialData, productId, isEditing = false }: ProductFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<ProductFormData>(initialData || DEFAULT_PRODUCT_FORM);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar categorías
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (err) {
        console.error('Error loading categories:', err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSizeToggle = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleColorToggle = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const handleImageAdd = (url: string) => {
    if (formData.images.length < 10) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, url],
      }));
    }
  };

  const handleImageRemove = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleTagAdd = (tag: string) => {
    if (!formData.tags.includes(tag)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tag],
      }));
    }
  };

  const handleTagRemove = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const url = isEditing ? `/api/products/${productId}` : '/api/products';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error al guardar el producto');
      }

      router.push('/admin');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400">
          {error}
        </div>
      )}

      {/* Información básica */}
      <div className="bg-dark-900 rounded-2xl p-6">
        <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
          Información Básica
        </h3>
        
        <div className="grid gap-6">
          {/* Nombre */}
          <div>
            <label className="block text-dark-300 text-sm font-medium mb-2">
              Nombre del producto *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
              placeholder="Ej: Camiseta Oversize Urban"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-dark-300 text-sm font-medium mb-2">
              Descripción *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors resize-none"
              placeholder="Describe el producto..."
            />
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-dark-300 text-sm font-medium mb-2">
              Categoría *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              disabled={loadingCategories}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:outline-none focus:border-white/50 transition-colors"
            >
              <option value="">Seleccionar categoría</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Precios */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-dark-300 text-sm font-medium mb-2">
                Precio *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-dark-300 text-sm font-medium mb-2">
                Precio original (opcional)
              </label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice || ''}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="Para mostrar descuento"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Imágenes */}
      <ImageUploader
        images={formData.images}
        onAdd={handleImageAdd}
        onRemove={handleImageRemove}
      />

      {/* Variantes */}
      <div className="bg-dark-900 rounded-2xl p-6">
        <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
          Variantes
        </h3>
        <div className="space-y-6">
          <SizeSelector selected={formData.sizes} onToggle={handleSizeToggle} />
          <ColorSelector selected={formData.colors} onToggle={handleColorToggle} />
        </div>
      </div>

      {/* Tags */}
      <TagInput
        tags={formData.tags}
        onAdd={handleTagAdd}
        onRemove={handleTagRemove}
      />

      {/* Estado */}
      <div className="bg-dark-900 rounded-2xl p-6">
        <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
          Estado
        </h3>

        <div className="grid gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="inStock"
              checked={formData.inStock}
              onChange={handleChange}
              className="w-5 h-5 rounded bg-dark-800 border-dark-700 text-white focus:ring-0 focus:ring-offset-0"
            />
            <span className="text-white">Disponible en stock</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="w-5 h-5 rounded bg-dark-800 border-dark-700 text-white focus:ring-0 focus:ring-offset-0"
            />
            <span className="text-white">Producto destacado</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
              className="w-5 h-5 rounded bg-dark-800 border-dark-700 text-white focus:ring-0 focus:ring-offset-0"
            />
            <span className="text-white">Producto activo (visible en la tienda)</span>
          </label>

          <div>
            <label className="block text-dark-300 text-sm font-medium mb-2">
              Cantidad en stock
            </label>
            <input
              type="number"
              name="stockQuantity"
              value={formData.stockQuantity}
              onChange={handleChange}
              min="0"
              className="w-full md:w-48 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-4 px-6 bg-white text-dark-900 font-bold text-lg rounded-xl hover:bg-dark-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              {isEditing ? 'Actualizar Producto' : 'Crear Producto'}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="py-4 px-6 bg-dark-800 text-white font-bold rounded-xl hover:bg-dark-700 transition-colors flex items-center justify-center gap-3"
        >
          <X className="w-5 h-5" />
          Cancelar
        </button>
      </div>
    </form>
  );
}
