// Barrel export de constantes
export * from './sizes';
export * from './colors';

// Configuración de la tienda
export const STORE_CONFIG = {
  name: 'StreetWear',
  tagline: 'Moda Urbana',
  location: 'Medellín, Colombia',
  email: 'info@streetwear.co',
  instagramUrl: 'https://instagram.com',
  currency: 'COP',
  locale: 'es-CO',
} as const;

// Configuración de WhatsApp
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573001234567';

// Límites de la aplicación
export const LIMITS = {
  maxProductImages: 10,
  maxProductNameLength: 100,
  maxProductDescriptionLength: 1000,
  maxCategoryNameLength: 50,
  maxCategoryDescriptionLength: 200,
  defaultPageSize: 20,
  maxPageSize: 100,
} as const;
