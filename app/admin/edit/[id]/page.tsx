'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import AdminAuth from '@/components/AdminAuth';
import { AdminForm } from '@/components';
import { ProductFormData, ProductType } from '@/lib/types';
import { Loader2 } from 'lucide-react';

function EditProductContent() {
  const params = useParams();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();

        if (data.success) {
          setProduct(data.data);
        } else {
          setError(data.error || 'Producto no encontrado');
        }
      } catch (err) {
        setError('Error al cargar el producto');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error || 'Producto no encontrado'}</p>
          <a href="/admin" className="text-white underline">
            Volver al panel
          </a>
        </div>
      </div>
    );
  }

  // Convertir el producto al formato del formulario
  const initialData: ProductFormData = {
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    description: product.description,
    images: product.images,
    category: typeof product.category === 'object' ? product.category._id : product.category,
    sizes: product.sizes,
    colors: product.colors,
    inStock: product.inStock,
    stockQuantity: product.stockQuantity,
    isFeatured: product.isFeatured,
    isActive: product.isActive,
    tags: product.tags,
  };

  return (
    <div className="min-h-screen bg-dark-950 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
            Editar Producto
          </h1>
          <p className="text-dark-400 mt-1">
            Modificando: {product.name}
          </p>
        </div>

        {/* Form */}
        <AdminForm 
          initialData={initialData} 
          productId={product._id} 
          isEditing={true} 
        />
      </div>
    </div>
  );
}

export default function EditProductPage() {
  return (
    <AdminAuth>
      <EditProductContent />
    </AdminAuth>
  );
}