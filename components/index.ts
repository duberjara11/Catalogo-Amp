// Barrel export principal de componentes
// Este archivo mantiene compatibilidad hacia atrás mientras migramos

// Layout
export { Navbar, Footer } from './layout';

// Products
export { ProductCard, ProductGrid } from './products';

// Categories
export { CategoryCard } from './categories';

// Shared
export { WhatsAppButton, FloatingWhatsAppButton } from './shared';

// Admin
export { 
  AdminAuth, 
  AdminHeader, 
  ProductForm,
  ImageUploader,
  SizeSelector,
  ColorSelector,
  TagInput,
} from './admin';

// UI
export { Spinner } from './ui';

// Legacy exports para compatibilidad (DEPRECADO - usar imports específicos)
export { default as AdminForm } from './AdminForm';
