// Utilidades para generar slugs

/**
 * Genera un slug URL-friendly a partir de un string
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remover acentos
    .replace(/[^a-z0-9]+/g, '-')     // Reemplazar caracteres especiales con guiones
    .replace(/(^-|-$)/g, '');        // Remover guiones al inicio y final
}

/**
 * Genera un slug único añadiendo un sufijo si es necesario
 */
export function generateUniqueSlug(text: string, existingSlugs: string[]): string {
  let slug = generateSlug(text);
  let counter = 1;
  
  while (existingSlugs.includes(slug)) {
    slug = `${generateSlug(text)}-${counter}`;
    counter++;
  }
  
  return slug;
}
