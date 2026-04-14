// Constantes de tamaños disponibles

export const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
export const PANTS_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42'] as const;
export const SHOE_SIZES = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'] as const;

export const AVAILABLE_SIZES = [...CLOTHING_SIZES, ...PANTS_SIZES] as const;

export type ClothingSize = typeof CLOTHING_SIZES[number];
export type PantsSize = typeof PANTS_SIZES[number];
export type ShoeSize = typeof SHOE_SIZES[number];
export type AvailableSize = typeof AVAILABLE_SIZES[number];
