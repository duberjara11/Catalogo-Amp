// Tipos para Categorías

export interface CategoryType {
  _id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  order: number;
  isActive: boolean;
}

export interface CategoryFormData {
  name: string;
  slug: string;
  image: string;
  description?: string;
  order: number;
  isActive: boolean;
}
