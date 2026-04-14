// Datos de ejemplo para categorías - ÚNICA FUENTE DE VERDAD
import type { CategoryType } from '@/lib/types';

export const SAMPLE_CATEGORIES: CategoryType[] = [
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

/**
 * Obtiene una categoría de ejemplo por slug
 */
export function getSampleCategoryBySlug(slug: string): CategoryType | undefined {
  return SAMPLE_CATEGORIES.find(c => c.slug === slug);
}

/**
 * Obtiene una categoría de ejemplo por ID
 */
export function getSampleCategoryById(id: string): CategoryType | undefined {
  return SAMPLE_CATEGORIES.find(c => c._id === id);
}
