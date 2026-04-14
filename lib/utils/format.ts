// Utilidades de formato

import { STORE_CONFIG } from '@/lib/constants';

/**
 * Formatea un precio en formato de moneda colombiana
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: 'currency',
    currency: STORE_CONFIG.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Calcula el porcentaje de descuento
 */
export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  if (!originalPrice || originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

/**
 * Formatea una fecha en formato legible
 */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat(STORE_CONFIG.locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}
