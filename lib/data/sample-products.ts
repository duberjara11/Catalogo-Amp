// Datos de ejemplo para productos - ÚNICA FUENTE DE VERDAD
import type { ProductType } from '@/lib/types';
import { SAMPLE_CATEGORIES, getSampleCategoryById } from './sample-categories';

// Helper para crear producto con categoría embebida
const createProduct = (
  id: string,
  categoryId: string,
  data: Omit<ProductType, '_id' | 'category' | 'createdAt' | 'updatedAt'>
): ProductType => ({
  _id: id,
  category: getSampleCategoryById(categoryId) || categoryId,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...data,
});

export const SAMPLE_PRODUCTS: ProductType[] = [
  createProduct('1', '1', {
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
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Blanco'],
    inStock: true,
    stockQuantity: 15,
    isFeatured: true,
    isActive: true,
    tags: ['oversize', 'urban', 'nuevo'],
  }),
  createProduct('2', '2', {
    name: 'Hoodie Premium Street',
    slug: 'hoodie-premium-street',
    price: 159000,
    description: 'Hoodie premium con capucha doble. Tela fleece de alta calidad para máximo confort.',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'],
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro', 'Gris'],
    inStock: true,
    stockQuantity: 8,
    isFeatured: true,
    isActive: true,
    tags: ['hoodie', 'premium'],
  }),
  createProduct('3', '3', {
    name: 'Jean Cargo Wide Leg',
    slug: 'jean-cargo-wide-leg',
    price: 189000,
    description: 'Jean cargo de pierna ancha con múltiples bolsillos. Diseño funcional y moderno.',
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'],
    sizes: ['28', '30', '32', '34'],
    colors: ['Azul', 'Negro'],
    inStock: true,
    stockQuantity: 12,
    isFeatured: true,
    isActive: true,
    tags: ['cargo', 'wide leg'],
  }),
  createProduct('4', '4', {
    name: 'Jogger Tech Fleece',
    slug: 'jogger-tech-fleece',
    price: 139000,
    description: 'Jogger tech fleece ultra cómodo. Perfecto para el día a día con estilo.',
    images: ['https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Gris'],
    inStock: true,
    stockQuantity: 20,
    isFeatured: true,
    isActive: true,
    tags: ['tech', 'fleece'],
  }),
  createProduct('5', '5', {
    name: 'Sneaker Urban Runner',
    slug: 'sneaker-urban-runner',
    price: 289000,
    originalPrice: 350000,
    description: 'Sneaker urbano con tecnología de confort avanzada. Diseño exclusivo.',
    images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Blanco', 'Negro'],
    inStock: true,
    stockQuantity: 10,
    isFeatured: true,
    isActive: true,
    tags: ['sneaker', 'urban'],
  }),
  createProduct('6', '1', {
    name: 'Camiseta Graphic Street',
    slug: 'camiseta-graphic-street',
    price: 79000,
    description: 'Camiseta con gráfico exclusivo de diseñador.',
    images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800'],
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro'],
    inStock: true,
    stockQuantity: 20,
    isFeatured: false,
    isActive: true,
    tags: ['graphic'],
  }),
  createProduct('7', '1', {
    name: 'Camiseta Basic Essential',
    slug: 'camiseta-basic-essential',
    price: 59000,
    description: 'Camiseta básica premium de algodón peinado.',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blanco', 'Negro', 'Gris'],
    inStock: true,
    stockQuantity: 50,
    isFeatured: false,
    isActive: true,
    tags: ['basic', 'essential'],
  }),
];

/**
 * Obtiene un producto de ejemplo por ID
 */
export function getSampleProductById(id: string): ProductType | undefined {
  return SAMPLE_PRODUCTS.find(p => p._id === id);
}

/**
 * Obtiene productos de ejemplo por categoría (slug)
 */
export function getSampleProductsByCategory(categorySlug: string): ProductType[] {
  return SAMPLE_PRODUCTS.filter(p => {
    const category = typeof p.category === 'string' ? p.category : p.category.slug;
    return category === categorySlug;
  });
}

/**
 * Obtiene productos destacados
 */
export function getFeaturedSampleProducts(limit?: number): ProductType[] {
  const featured = SAMPLE_PRODUCTS.filter(p => p.isFeatured);
  return limit ? featured.slice(0, limit) : featured;
}

/**
 * Obtiene productos relacionados (misma categoría, excluyendo el actual)
 */
export function getRelatedSampleProducts(productId: string, limit = 4): ProductType[] {
  const product = getSampleProductById(productId);
  if (!product) return [];
  
  const categorySlug = typeof product.category === 'string' 
    ? product.category 
    : product.category.slug;
  
  return SAMPLE_PRODUCTS
    .filter(p => p._id !== productId && (
      typeof p.category === 'string' 
        ? p.category === categorySlug 
        : p.category.slug === categorySlug
    ))
    .slice(0, limit);
}
