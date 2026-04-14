/**
 * @deprecated Este archivo se mantiene por compatibilidad.
 * Usa imports desde '@/lib/types/index' para tipos
 * y '@/lib/utils' para funciones utilitarias
 * y '@/lib/constants' para constantes
 */

// Re-exportar tipos desde la nueva ubicación
export type { CategoryType, CategoryFormData } from './types/category.types';
export type { ProductType, ProductFormData } from './types/product.types';
export type { ApiResponse, PaginatedResponse, ApiError } from './types/api.types';

// Re-exportar utilidades desde la nueva ubicación
export { formatPrice, calculateDiscount, formatDate } from './utils/format';
export { generateWhatsAppLink, generateWhatsAppContactLink } from './utils/whatsapp';

// Re-exportar constantes desde la nueva ubicación
export { WHATSAPP_NUMBER, AVAILABLE_SIZES, AVAILABLE_COLORS } from './constants';
