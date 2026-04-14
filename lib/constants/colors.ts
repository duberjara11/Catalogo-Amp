// Constantes de colores disponibles

export interface ColorOption {
  name: string;
  value: string;
}

export const AVAILABLE_COLORS: ColorOption[] = [
  { name: 'Negro', value: '#000000' },
  { name: 'Blanco', value: '#FFFFFF' },
  { name: 'Gris', value: '#6B7280' },
  { name: 'Rojo', value: '#EF4444' },
  { name: 'Azul', value: '#3B82F6' },
  { name: 'Verde', value: '#22C55E' },
  { name: 'Amarillo', value: '#EAB308' },
  { name: 'Morado', value: '#A855F7' },
  { name: 'Rosa', value: '#EC4899' },
  { name: 'Naranja', value: '#F97316' },
  { name: 'Beige', value: '#D4B896' },
  { name: 'Café', value: '#92400E' },
];

export const COLOR_NAMES = AVAILABLE_COLORS.map(c => c.name);
