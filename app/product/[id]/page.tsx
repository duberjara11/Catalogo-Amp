import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { WhatsAppButton, ProductGrid } from '@/components';
import { ProductType, formatPrice, CategoryType } from '@/lib/types';
import { ArrowLeft, Heart, Share2, Truck, RotateCcw, Shield, Check } from 'lucide-react';

interface ProductPageProps {
  params: { id: string };
}

// Producto de ejemplo
const sampleProduct: ProductType = {
  _id: '1',
  name: 'Camiseta Oversize Urban Black',
  slug: 'camiseta-oversize-urban-black',
  price: 89000,
  originalPrice: 120000,
  description: `Camiseta oversize con estampado urbano exclusivo. Confeccionada en algodón 100% premium de 180 gramos para máxima comodidad y durabilidad.

Características:
• Corte oversize moderno
• Estampado de alta definición
• Cuello redondo reforzado
• Costuras dobles
• Lavado especial para suavidad extra

Ideal para combinar con jeans cargo, joggers o shorts. El fit oversize permite un look relajado pero con mucho estilo.`,
  images: [
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
    'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
  ],
  category: { _id: '1', name: 'Camisetas', slug: 'camisetas', image: '', order: 1, isActive: true },
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Negro', 'Blanco'],
  inStock: true,
  stockQuantity: 15,
  isFeatured: true,
  isActive: true,
  tags: ['oversize', 'urban', 'nuevo'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const relatedProducts: ProductType[] = [
  {
    _id: '2',
    name: 'Camiseta Graphic Street',
    slug: 'camiseta-graphic-street',
    price: 79000,
    description: 'Camiseta con gráfico exclusivo',
    images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800'],
    category: 'camisetas',
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro'],
    inStock: true,
    stockQuantity: 20,
    isFeatured: false,
    isActive: true,
    tags: ['graphic'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    name: 'Camiseta Basic Essential',
    slug: 'camiseta-basic-essential',
    price: 59000,
    description: 'Camiseta básica premium',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],
    category: 'camisetas',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blanco'],
    inStock: true,
    stockQuantity: 50,
    isFeatured: false,
    isActive: true,
    tags: ['basic'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    name: 'Hoodie Premium Street',
    slug: 'hoodie-premium-street',
    price: 159000,
    description: 'Hoodie premium con capucha doble',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'],
    category: 'buzos',
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro', 'Gris'],
    inStock: true,
    stockQuantity: 8,
    isFeatured: true,
    isActive: true,
    tags: ['hoodie', 'premium'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    name: 'Jean Cargo Wide Leg',
    slug: 'jean-cargo-wide-leg',
    price: 189000,
    description: 'Jean cargo de pierna ancha',
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'],
    category: 'jeans',
    sizes: ['30', '32', '34'],
    colors: ['Azul'],
    inStock: true,
    stockQuantity: 12,
    isFeatured: false,
    isActive: true,
    tags: ['cargo'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

async function getProduct(id: string): Promise<ProductType | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return sampleProduct;
    const data = await res.json();
    return data.success ? data.data : sampleProduct;
  } catch {
    return sampleProduct;
  }
}

async function getRelatedProducts(categorySlug: string, excludeId: string): Promise<ProductType[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/products?category=${categorySlug}&limit=4&exclude=${excludeId}`, {
      cache: 'no-store',
    });
    if (!res.ok) return relatedProducts;
    const data = await res.json();
    return data.success ? data.data : relatedProducts;
  } catch {
    return relatedProducts;
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.id);
  
  if (!product) {
    return { title: 'Producto no encontrado' };
  }

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | StreetWear`,
      description: product.description.slice(0, 160),
      images: product.images,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  const categorySlug = typeof product.category === 'object' ? product.category.slug : 'camisetas';
  const categoryName = typeof product.category === 'object' ? product.category.name : 'Camisetas';
  const related = await getRelatedProducts(categorySlug, product._id);

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/" className="text-dark-400 hover:text-white transition-colors">
            Inicio
          </Link>
          <span className="text-dark-600">/</span>
          <Link href={`/category/${categorySlug}`} className="text-dark-400 hover:text-white transition-colors">
            {categoryName}
          </Link>
          <span className="text-dark-600">/</span>
          <span className="text-white truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-dark-900">
              <Image
                src={product.images[0] || '/images/placeholder-product.jpg'}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {hasDiscount && (
                <span className="absolute top-4 left-4 px-4 py-2 bg-red-500 text-white font-bold rounded-lg">
                  -{discountPercentage}%
                </span>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-dark-950/70 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold uppercase tracking-wider">
                    Agotado
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    className="relative aspect-square rounded-xl overflow-hidden bg-dark-900 border-2 border-transparent hover:border-white/50 transition-colors"
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:py-8">
            {/* Header */}
            <div className="mb-6">
              <Link
                href={`/category/${categorySlug}`}
                className="text-dark-400 text-sm uppercase tracking-wider hover:text-white transition-colors"
              >
                {categoryName}
              </Link>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white uppercase tracking-wide mt-2">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl md:text-4xl font-bold text-white">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-xl text-dark-500 line-through">
                  {formatPrice(product.originalPrice!)}
                </span>
              )}
            </div>

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Talla</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className="w-12 h-12 flex items-center justify-center bg-dark-900 border border-dark-700 rounded-lg text-white font-medium hover:bg-white hover:text-dark-900 transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mb-8">
                <h3 className="text-white font-semibold mb-3">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className="px-4 py-2 bg-dark-900 border border-dark-700 rounded-lg text-white font-medium hover:bg-white hover:text-dark-900 transition-colors"
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Status */}
            <div className="mb-8">
              {product.inStock ? (
                <div className="flex items-center gap-2 text-green-400">
                  <Check className="w-5 h-5" />
                  <span className="font-medium">Disponible</span>
                  {product.stockQuantity > 0 && product.stockQuantity < 10 && (
                    <span className="text-dark-400">
                      (Solo quedan {product.stockQuantity} unidades)
                    </span>
                  )}
                </div>
              ) : (
                <div className="text-red-400 font-medium">
                  Temporalmente agotado
                </div>
              )}
            </div>

            {/* WhatsApp Button */}
            <div className="mb-8">
              <WhatsAppButton product={product} variant="large" />
            </div>

            {/* Secondary Actions */}
            <div className="flex gap-4 mb-8">
              <button className="flex-1 py-3 px-4 bg-dark-900 border border-dark-700 rounded-xl text-white font-semibold hover:bg-dark-800 transition-colors flex items-center justify-center gap-2">
                <Heart className="w-5 h-5" />
                Guardar
              </button>
              <button className="py-3 px-4 bg-dark-900 border border-dark-700 rounded-xl text-white hover:bg-dark-800 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-dark-800">
              <div className="flex items-center gap-3 text-dark-300">
                <Truck className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Envío a todo el país</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <RotateCcw className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Cambios gratis</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <Shield className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Pago seguro</span>
              </div>
            </div>

            {/* Description */}
            <div className="py-6 border-t border-dark-800">
              <h3 className="text-white font-semibold mb-4">Descripción</h3>
              <div className="text-dark-300 whitespace-pre-line leading-relaxed">
                {product.description}
              </div>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="py-6 border-t border-dark-800">
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-dark-900 text-dark-400 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 md:py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductGrid
            products={related}
            title="También te puede gustar"
            subtitle="Productos relacionados"
          />
        </div>
      </section>
    </div>
  );
}
