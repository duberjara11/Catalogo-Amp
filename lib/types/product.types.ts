// Tipos para Productos
import type { CategoryType } from './category.types';

export interface ProductType {
  _id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  category: CategoryType | string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  stockQuantity: number;
  isFeatured: boolean;
  isActive: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  stockQuantity: number;
  isFeatured: boolean;
  isActive: boolean;
  tags: string[];
}

export const DEFAULT_PRODUCT_FORM: ProductFormData = {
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
