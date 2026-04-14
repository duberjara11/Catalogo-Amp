import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ProductGrid } from '@/components';
import { ProductType, CategoryType } from '@/lib/types';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';

interface CategoryPageProps {
  params: { slug: string };
  searchParams: { sort?: string; size?: string };
}

// Datos de ejemplo
const sampleProducts: ProductType[] = [
  {
    _id: '1',
    name: 'Camiseta Oversize Urban Black',
    slug: 'camiseta-oversize-urban-black',
    price: 89000,
    originalPrice: 120000,
    description: 'Camiseta oversize con estampado urbano',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'],
    category: 'camisetas',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Blanco'],
    inStock: true,
    stockQuantity: 15,
    isFeatured: true,
    isActive: true,
    tags: ['oversize', 'urban'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    name: 'Camiseta Graphic Street',
    slug: 'camiseta-graphic-street',
    price: 79000,
    description: 'Camiseta con gráfico exclusivo',
    images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800'],
    category: 'camisetas',
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro', 'Blanco', 'Gris'],
    inStock: true,
    stockQuantity: 20,
    isFeatured: false,
    isActive: true,
    tags: ['graphic', 'street'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    name: 'Camiseta Basic Essential',
    slug: 'camiseta-basic-essential',
    price: 59000,
    description: 'Camiseta básica premium de algodón',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],
    category: 'camisetas',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Negro', 'Blanco', 'Gris', 'Beige'],
    inStock: true,
    stockQuantity: 50,
    isFeatured: false,
    isActive: true,
    tags: ['basic', 'essential'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    name: 'Camiseta Tie Dye Urban',
    slug: 'camiseta-tie-dye-urban',
    price: 99000,
    description: 'Camiseta tie dye hecha a mano',
    images: ['https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800'],
    category: 'camisetas',
    sizes: ['S', 'M', 'L'],
    colors: ['Multicolor'],
    inStock: true,
    stockQuantity: 8,
    isFeatured: true,
    isActive: true,
    tags: ['tie dye', 'handmade'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const categoryInfo: Record<string, { name: string; description: string; image: string }> = {
  camisetas: {
    name: 'Camisetas',
    description: 'Oversize, básicas y con estampados únicos. Algodón premium.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1920',
  },
  buzos: {
    name: 'Buzos',
    description: 'Hoodies y crewnecks premium para el streetwear más auténtico.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1920',
  },
  jeans: {
    name: 'Jeans',
    description: 'Cortes baggy, slim, cargo y wide leg. Denim de alta calidad.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1920',
  },
  joggers: {
    name: 'Joggers',
    description: 'Comodidad con estilo urbano. Tech fleece y algodón premium.',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=1920',
  },
  tenis: {
    name: 'Tenis',
    description: 'Los sneakers más buscados. Ediciones limitadas y clásicos.',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1920',
  },
  accesorios: {
    name: 'Accesorios',
    description: 'Gorras, bolsos, cadenas y más para completar tu outfit.',
    image: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=1920',
  },
  all: {
    name: 'Todos los Productos',
    description: 'Explora todo nuestro catálogo de moda urbana.',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1920',
  },
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = categoryInfo[params.slug];
  
  if (!category) {
    return {
      title: 'Categoría no encontrada',
    };
  }

  return {
    title: category.name,
    description: category.description,
    openGraph: {
      title: `${category.name} | StreetWear`,
      description: category.description,
      images: [category.image],
    },
  };
}

async function getCategoryProducts(slug: string): Promise<ProductType[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const url = slug === 'all' 
      ? `${baseUrl}/api/products` 
      : `${baseUrl}/api/products?category=${slug}`;
    
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return data.success ? data.data : sampleProducts;
  } catch {
    return sampleProducts;
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const category = categoryInfo[params.slug];
  
  if (!category) {
    notFound();
  }

  const products = await getCategoryProducts(params.slug);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-dark-950/40 to-dark-950" />
        </div>

        <div className="relative z-10 text-center px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-dark-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-wider mb-4">
            {category.name}
          </h1>
          <p className="text-dark-200 text-lg max-w-xl mx-auto">
            {category.description}
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-8 border-b border-dark-800">
            <p className="text-dark-400">
              <span className="text-white font-semibold">{products.length}</span> productos encontrados
            </p>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-dark-900 rounded-lg text-dark-300 hover:text-white transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
                Filtros
              </button>
              
              <select className="px-4 py-2 bg-dark-900 rounded-lg text-white border-none focus:outline-none focus:ring-2 focus:ring-white/20">
                <option value="newest">Más recientes</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="name">Nombre A-Z</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <ProductGrid products={products} />

          {/* Load More */}
          {products.length >= 12 && (
            <div className="text-center mt-12">
              <button className="btn-secondary">
                Cargar más productos
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
