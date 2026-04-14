import { ProductType } from '@/lib/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: ProductType[];
  title?: string;
  subtitle?: string;
}

const ProductGrid = ({ products, title, subtitle }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-dark-800 rounded-full flex items-center justify-center">
          <svg
            className="w-12 h-12 text-dark-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        </div>
        <h3 className="text-white text-xl font-semibold mb-2">
          No hay productos disponibles
        </h3>
        <p className="text-dark-400 max-w-md mx-auto">
          Pronto agregaremos nuevos productos a esta categoría. ¡Vuelve pronto!
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      {(title || subtitle) && (
        <div className="mb-8 md:mb-12">
          {subtitle && (
            <p className="text-dark-400 text-sm uppercase tracking-wider mb-2">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white uppercase tracking-wide">
              {title}
            </h2>
          )}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
