// Barrel export de base de datos
export { default as dbConnect, isConnected } from './connection';

// Modelos - re-exportar para acceso conveniente
export { default as Product } from './models/product.model';
export { default as Category } from './models/category.model';
export { default as User } from './models/user.model';
