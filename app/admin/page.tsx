'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductType, formatPrice } from '@/lib/types';
import AdminAuth, { AdminHeader } from '@/components/AdminAuth';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Package, 
  Tags,
  DollarSign,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ShoppingBag
} from 'lucide-react';

function AdminDashboard() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/products?limit=100');
      const data = await res.json();
      
      if (data.success) {
        setProducts(data.data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await res.json();
      
      if (data.success) {
        setProducts(products.filter(p => p._id !== id));
        setDeleteConfirm(null);
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Error al eliminar producto');
    }
  };

  const toggleActive = async (product: ProductType) => {
    try {
      const res = await fetch(`/api/products/${product._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !product.isActive }),
      });
      
      if (res.ok) {
        setProducts(products.map(p => 
          p._id === product._id ? { ...p, isActive: !p.isActive } : p
        ));
      }
    } catch (err) {
      console.error('Error toggling active:', err);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = {
    total: products.length,
    active: products.filter(p => p.isActive).length,
    inStock: products.filter(p => p.inStock).length,
    featured: products.filter(p => p.isFeatured).length,
  };

  return (
    <div className="min-h-screen bg-dark-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Header with Logout */}
        <AdminHeader />
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
              Panel Admin
            </h1>
            <p className="text-dark-400 mt-1">
              Gestiona tu catálogo de productos
            </p>
          </div>
          <Link
            href="/admin/new"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-dark-900 font-bold rounded-xl hover:bg-dark-100 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nuevo Producto
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-dark-800 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Total</p>
                <p className="text-white text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Activos</p>
                <p className="text-white text-2xl font-bold">{stats.active}</p>
              </div>
            </div>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">En Stock</p>
                <p className="text-white text-2xl font-bold">{stats.inStock}</p>
              </div>
            </div>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Tags className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Destacados</p>
                <p className="text-white text-2xl font-bold">{stats.featured}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full pl-12 pr-4 py-3 bg-dark-900 border border-dark-800 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-dark-600 transition-colors"
          />
        </div>

        {/* Products Table */}
        <div className="bg-dark-900 rounded-2xl border border-dark-800 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-16 text-red-400">
              <AlertCircle className="w-12 h-12 mb-4" />
              <p>{error}</p>
              <button 
                onClick={fetchProducts}
                className="mt-4 text-white underline hover:no-underline"
              >
                Reintentar
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Package className="w-16 h-16 text-dark-600 mb-4" />
              <p className="text-dark-400 text-lg mb-4">
                {searchTerm ? 'No se encontraron productos' : 'No hay productos todavía'}
              </p>
              {!searchTerm && (
                <Link
                  href="/admin/new"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-dark-900 font-semibold rounded-lg"
                >
                  <Plus className="w-4 h-4" />
                  Crear primer producto
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dark-800/50">
                  <tr>
                    <th className="text-left py-4 px-4 text-dark-400 font-medium text-sm uppercase tracking-wider">
                      Producto
                    </th>
                    <th className="text-left py-4 px-4 text-dark-400 font-medium text-sm uppercase tracking-wider hidden md:table-cell">
                      Categoría
                    </th>
                    <th className="text-left py-4 px-4 text-dark-400 font-medium text-sm uppercase tracking-wider">
                      Precio
                    </th>
                    <th className="text-center py-4 px-4 text-dark-400 font-medium text-sm uppercase tracking-wider hidden sm:table-cell">
                      Estado
                    </th>
                    <th className="text-right py-4 px-4 text-dark-400 font-medium text-sm uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-800">
                  {filteredProducts.map((product) => (
                    <tr key={product._id} className="hover:bg-dark-800/30 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-4">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-dark-800 flex-shrink-0">
                            <Image
                              src={product.images[0] || '/images/placeholder-product.jpg'}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-white font-medium truncate max-w-[200px]">
                              {product.name}
                            </p>
                            <p className="text-dark-500 text-sm truncate max-w-[200px]">
                              {product.sizes.join(', ')}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden md:table-cell">
                        <span className="text-dark-300">
                          {typeof product.category === 'object' 
                            ? product.category.name 
                            : product.category}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <span className="text-white font-semibold">
                            {formatPrice(product.price)}
                          </span>
                          {product.originalPrice && product.originalPrice > product.price && (
                            <span className="text-dark-500 text-sm line-through ml-2">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden sm:table-cell">
                        <div className="flex justify-center gap-2">
                          {product.inStock ? (
                            <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                              Stock
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                              Agotado
                            </span>
                          )}
                          {product.isFeatured && (
                            <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                              Destacado
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => toggleActive(product)}
                            className={`p-2 rounded-lg transition-colors ${
                              product.isActive 
                                ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                : 'bg-dark-700 text-dark-400 hover:bg-dark-600'
                            }`}
                            title={product.isActive ? 'Desactivar' : 'Activar'}
                          >
                            {product.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                          </button>
                          <Link
                            href={`/admin/edit/${product._id}`}
                            className="p-2 bg-dark-700 text-white rounded-lg hover:bg-dark-600 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          {deleteConfirm === product._id ? (
                            <div className="flex gap-1">
                              <button
                                onClick={() => handleDelete(product._id)}
                                className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-xs"
                              >
                                ✓
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="p-2 bg-dark-700 text-white rounded-lg hover:bg-dark-600 transition-colors text-xs"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(product._id)}
                              className="p-2 bg-dark-700 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="text-dark-400 hover:text-white transition-colors text-sm"
          >
            ← Ver tienda
          </Link>
          <Link
            href="/admin/categories"
            className="text-dark-400 hover:text-white transition-colors text-sm"
          >
            Gestionar categorías
          </Link>
        </div>
      </div>
    </div>
  );
}

// Exportar con protección de autenticación
export default function AdminPage() {
  return (
    <AdminAuth>
      <AdminDashboard />
    </AdminAuth>
  );
}