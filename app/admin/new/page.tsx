import { Metadata } from 'next';
import AdminAuth from '@/components/AdminAuth';
import { AdminForm } from '@/components';

export const metadata: Metadata = {
  title: 'Nuevo Producto | Admin',
};

function NewProductContent() {
  return (
    <div className="min-h-screen bg-dark-950 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
            Nuevo Producto
          </h1>
          <p className="text-dark-400 mt-1">
            Agrega un nuevo producto al catálogo
          </p>
        </div>

        {/* Form */}
        <AdminForm />
      </div>
    </div>
  );
}

export default function NewProductPage() {
  return (
    <AdminAuth>
      <NewProductContent />
    </AdminAuth>
  );
}
