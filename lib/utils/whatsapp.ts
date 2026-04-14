// Utilidades de WhatsApp

import { WHATSAPP_NUMBER } from '@/lib/constants';
import type { ProductType } from '@/lib/types';
import { formatPrice } from './format';

/**
 * Genera un enlace de WhatsApp para consultar por un producto
 */
export function generateWhatsAppLink(product: ProductType): string {
  const message = encodeURIComponent(
    `¡Hola! 👋 Me interesa este producto:\n\n` +
    `📦 *${product.name}*\n` +
    `💰 Precio: ${formatPrice(product.price)}\n\n` +
    `¿Está disponible?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Genera un enlace de WhatsApp genérico
 */
export function generateWhatsAppContactLink(message?: string): string {
  const defaultMessage = '¡Hola! 👋 Me gustaría obtener más información.';
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
