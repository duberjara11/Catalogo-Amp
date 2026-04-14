'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  ProductFormData, 
  CategoryType, 
  AVAILABLE_SIZES, 
  AVAILABLE_COLORS 
} from '@/lib/types';
import { 
  Save, 
  X, 
  Plus, 
  Trash2, 
  Upload,
  Loader2,
  ImageIcon
} from 'lucide-react';

interface AdminFormProps {
  initialData?: ProductFormData;
  productId?: string;
  isEditing?: boolean;
}

const defaultFormData: ProductFormData = {
  name: '',
  price: 0,
  originalPrice: undefined,
  description: '',
  images: [],
  category: '',
  sizes: [],
  colors: [],
  inStock: true,
  stockQuantity: 0,
  isFeatured: false,
  isActive: true,
  tags: [],
};

const AdminForm = ({ initialData, productId, isEditing = false }: AdminFormProps) => {
  const router = useRouter();
  const [formData, setFormData] = useState<ProductFormData>(initialData || defaultFormData);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [tagInput, setTagInput] = useState('');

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

  const addImageUrl = () => {
    if (imageUrl.trim() && formData.images.length < 10) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, imageUrl.trim()],
      }));
      setImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim().toLowerCase()],
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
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
      <div className="bg-dark-900 rounded-2xl p-6">
        <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
          Imágenes
        </h3>

        {/* URL input */}
        <div className="flex gap-3 mb-4">
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
            placeholder="URL de la imagen (Cloudinary, Unsplash, etc.)"
          />
          <button
            type="button"
            onClick={addImageUrl}
            disabled={!imageUrl.trim() || formData.images.length >= 10}
            className="px-4 py-3 bg-white text-dark-900 font-semibold rounded-xl hover:bg-dark-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {formData.images.map((img, index) => (
            <div key={index} className="relative group aspect-square rounded-xl overflow-hidden bg-dark-800">
              <Image
                src={img}
                alt={`Producto ${index + 1}`}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 p-2 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              {index === 0 && (
                <span className="absolute bottom-2 left-2 px-2 py-1 bg-white text-dark-900 text-xs font-bold rounded">
                  Principal
                </span>
              )}
            </div>
          ))}
          
          {formData.images.length < 10 && (
            <div className="aspect-square rounded-xl border-2 border-dashed border-dark-700 flex flex-col items-center justify-center text-dark-500">
              <ImageIcon className="w-8 h-8 mb-2" />
              <span className="text-xs">Max 10 imágenes</span>
            </div>
          )}
        </div>
      </div>

      {/* Variantes */}
      <div className="bg-dark-900 rounded-2xl p-6">
        <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
          Variantes
        </h3>

        {/* Tallas */}
        <div className="mb-6">
          <label className="block text-dark-300 text-sm font-medium mb-3">
            Tallas disponibles
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => handleSizeToggle(size)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  formData.sizes.includes(size)
                    ? 'bg-white text-dark-900'
                    : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colores */}
        <div>
          <label className="block text-dark-300 text-sm font-medium mb-3">
            Colores disponibles
          </label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_COLORS.map((color) => (
              <button
                key={color.name}
                type="button"
                onClick={() => handleColorToggle(color.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  formData.colors.includes(color.name)
                    ? 'bg-white text-dark-900'
                    : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-dark-600"
                  style={{ backgroundColor: color.value }}
                />
                {color.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="bg-dark-900 rounded-2xl p-6">
        <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
          Etiquetas
        </h3>

        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
            placeholder="Agregar etiqueta..."
          />
          <button
            type="button"
            onClick={addTag}
            className="px-4 py-3 bg-white text-dark-900 font-semibold rounded-xl hover:bg-dark-100 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {formData.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2 px-3 py-1 bg-dark-800 text-dark-300 rounded-lg text-sm"
            >
              #{tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </span>
          ))}
        </div>
      </div>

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
};

export default AdminForm;
