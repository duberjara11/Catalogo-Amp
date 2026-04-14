import Link from 'next/link';
import Image from 'next/image';
import { CategoryCard, ProductGrid } from '@/components';
import { CategoryType, ProductType } from '@/lib/types';
import { ArrowRight, Truck, Shield, MessageCircle } from 'lucide-react';

// Datos de ejemplo para cuando no hay conexión a la DB
const sampleCategories: CategoryType[] = [
  {
    _id: '1',
    name: 'Camisetas',
    slug: 'camisetas',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    description: 'Oversize, básicas y con estampados únicos',
    order: 1,
    isActive: true,
  },
  {
    _id: '2',
    name: 'Buzos',
    slug: 'buzos',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
    description: 'Hoodies y crewnecks premium',
    order: 2,
    isActive: true,
  },
  {
    _id: '3',
    name: 'Jeans',
    slug: 'jeans',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
    description: 'Cortes baggy, slim y cargo',
    order: 3,
    isActive: true,
  },
  {
    _id: '4',
    name: 'Joggers',
    slug: 'joggers',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800',
    description: 'Comodidad con estilo urbano',
    order: 4,
    isActive: true,
  },
  {
    _id: '5',
    name: 'Tenis',
    slug: 'tenis',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800',
    description: 'Los sneakers más buscados',
    order: 5,
    isActive: true,
  },
  {
    _id: '6',
    name: 'Accesorios',
    slug: 'accesorios',
    image: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=800',
    description: 'Gorras, bolsos y más',
    order: 6,
    isActive: true,
  },
];

const sampleProducts: ProductType[] = [
  {
    _id: '1',
    name: 'Camiseta Oversize Urban Black',
    slug: 'camiseta-oversize-urban-black',
    price: 89000,
    originalPrice: 120000,
    description: 'Camiseta oversize con estampado urbano',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'],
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
  },
  {
    _id: '2',
    name: 'Hoodie Premium Street',
    slug: 'hoodie-premium-street',
    price: 159000,
    description: 'Hoodie premium con capucha doble',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'],
    category: { _id: '2', name: 'Buzos', slug: 'buzos', image: '', order: 2, isActive: true },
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
    _id: '3',
    name: 'Jean Cargo Wide Leg',
    slug: 'jean-cargo-wide-leg',
    price: 189000,
    description: 'Jean cargo de pierna ancha con múltiples bolsillos',
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'],
    category: { _id: '3', name: 'Jeans', slug: 'jeans', image: '', order: 3, isActive: true },
    sizes: ['28', '30', '32', '34'],
    colors: ['Azul', 'Negro'],
    inStock: true,
    stockQuantity: 12,
    isFeatured: true,
    isActive: true,
    tags: ['cargo', 'wide leg'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    name: 'Jogger Tech Fleece',
    slug: 'jogger-tech-fleece',
    price: 139000,
    description: 'Jogger tech fleece ultra cómodo',
    images: ['https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800'],
    category: { _id: '4', name: 'Joggers', slug: 'joggers', image: '', order: 4, isActive: true },
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Gris'],
    inStock: true,
    stockQuantity: 20,
    isFeatured: true,
    isActive: true,
    tags: ['tech', 'fleece'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

async function getCategories(): Promise<CategoryType[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/categories`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return data.success ? data.data : sampleCategories;
  } catch {
    return sampleCategories;
  }
}

async function getFeaturedProducts(): Promise<ProductType[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/products?featured=true&limit=4`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return data.success ? data.data : sampleProducts;
  } catch {
    return sampleProducts;
  }
}

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1920"
            alt="StreetWear Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/70 via-dark-950/50 to-dark-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-dark-300 uppercase tracking-[0.3em] text-sm mb-6 animate-fade-in">
            Nueva Colección 2026
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-wider mb-6 animate-slide-up">
            Define tu
            <br />
            <span className="text-gradient">Estilo</span>
          </h1>
          <p className="text-dark-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in">
            Moda urbana exclusiva para quienes marcan tendencia. 
            Streetwear premium directo a tu puerta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link
              href="#categorias"
              className="btn-primary inline-flex items-center justify-center gap-2 text-lg"
            >
              Explorar Colección
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/category/camisetas"
              className="btn-outline inline-flex items-center justify-center text-lg"
            >
              Ver Novedades
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-dark-900 border-y border-dark-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="flex items-center justify-center gap-4">
              <Truck className="w-8 h-8 text-white" />
              <div>
                <p className="text-white font-semibold">Envío Nacional</p>
                <p className="text-dark-400 text-sm">A toda Colombia</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Shield className="w-8 h-8 text-white" />
              <div>
                <p className="text-white font-semibold">Pago Seguro</p>
                <p className="text-dark-400 text-sm">100% protegido</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <MessageCircle className="w-8 h-8 text-white" />
              <div>
                <p className="text-white font-semibold">Soporte WhatsApp</p>
                <p className="text-dark-400 text-sm">Respuesta inmediata</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categorias" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-dark-400 uppercase tracking-wider text-sm mb-3">
              Explora
            </p>
            <h2 className="section-title">Categorías</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {categories.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <p className="text-dark-400 uppercase tracking-wider text-sm mb-3">
                Lo más buscado
              </p>
              <h2 className="section-title">Destacados</h2>
            </div>
            <Link
              href="/category/all"
              className="mt-4 md:mt-0 text-white hover:text-dark-300 transition-colors inline-flex items-center gap-2 font-medium"
            >
              Ver todo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-dark-400 uppercase tracking-wider text-sm mb-3">
            @streetwear_co
          </p>
          <h2 className="section-title mb-6">Síguenos en Instagram</h2>
          <p className="text-dark-300 text-lg mb-8 max-w-2xl mx-auto">
            Únete a nuestra comunidad y sé el primero en conocer las nuevas colecciones, 
            ofertas exclusivas y contenido streetwear.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 text-lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Seguir en Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
