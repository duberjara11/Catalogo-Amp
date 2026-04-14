// Script para poblar la base de datos con datos de ejemplo
// Ejecutar con: npx tsx scripts/seed.ts

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI no definida en .env.local');
  process.exit(1);
}

// Schemas inline para el script
const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: String,
  description: String,
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true },
  price: { type: Number, required: true },
  originalPrice: Number,
  description: { type: String, required: true },
  images: [String],
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  sizes: [String],
  colors: [String],
  inStock: { type: Boolean, default: true },
  stockQuantity: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  tags: [String],
}, { timestamps: true });

ProductSchema.pre('save', function(next) {
  if (!this.slug) {
    this.slug = this.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      + '-' + Date.now().toString(36);
  }
  next();
});

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const User = mongoose.models.User || mongoose.model('User', UserSchema);

// Datos de categorías
const categoriesData = [
  {
    name: 'Camisetas',
    slug: 'camisetas',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    description: 'Oversize, básicas y con estampados únicos',
    order: 1,
  },
  {
    name: 'Buzos',
    slug: 'buzos',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
    description: 'Hoodies y crewnecks premium',
    order: 2,
  },
  {
    name: 'Jeans',
    slug: 'jeans',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
    description: 'Cortes baggy, slim y cargo',
    order: 3,
  },
  {
    name: 'Joggers',
    slug: 'joggers',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800',
    description: 'Comodidad con estilo urbano',
    order: 4,
  },
  {
    name: 'Tenis',
    slug: 'tenis',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800',
    description: 'Los sneakers más buscados',
    order: 5,
  },
  {
    name: 'Accesorios',
    slug: 'accesorios',
    image: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=800',
    description: 'Gorras, bolsos y más',
    order: 6,
  },
];

// Datos de productos
const productsData = [
  {
    name: 'Camiseta Oversize Urban Black',
    price: 89000,
    originalPrice: 120000,
    description: 'Camiseta oversize con estampado urbano exclusivo. Confeccionada en algodón 100% premium de 180 gramos para máxima comodidad y durabilidad.\n\nCaracterísticas:\n• Corte oversize moderno\n• Estampado de alta definición\n• Cuello redondo reforzado',
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'],
    categorySlug: 'camisetas',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Blanco'],
    stockQuantity: 15,
    isFeatured: true,
    tags: ['oversize', 'urban', 'nuevo'],
  },
  {
    name: 'Camiseta Graphic Street',
    price: 79000,
    description: 'Camiseta con gráfico exclusivo de edición limitada. Diseño urbano con mensaje streetwear.',
    images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800'],
    categorySlug: 'camisetas',
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro', 'Blanco', 'Gris'],
    stockQuantity: 20,
    tags: ['graphic', 'street', 'limited'],
  },
  {
    name: 'Camiseta Basic Essential White',
    price: 59000,
    description: 'Camiseta básica premium de algodón. El básico perfecto para cualquier outfit.',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'],
    categorySlug: 'camisetas',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blanco', 'Negro', 'Gris', 'Beige'],
    stockQuantity: 50,
    tags: ['basic', 'essential'],
  },
  {
    name: 'Hoodie Premium Street',
    price: 159000,
    description: 'Hoodie premium con capucha doble. Algodón fleece de alta calidad, interior suave.',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'],
    categorySlug: 'buzos',
    sizes: ['M', 'L', 'XL'],
    colors: ['Negro', 'Gris'],
    stockQuantity: 8,
    isFeatured: true,
    tags: ['hoodie', 'premium', 'nuevo'],
  },
  {
    name: 'Crewneck Minimal',
    price: 129000,
    description: 'Crewneck minimalista con bordado sutil. Perfecto para looks limpios y modernos.',
    images: ['https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800'],
    categorySlug: 'buzos',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Beige', 'Verde'],
    stockQuantity: 12,
    tags: ['crewneck', 'minimal'],
  },
  {
    name: 'Jean Cargo Wide Leg',
    price: 189000,
    description: 'Jean cargo de pierna ancha con múltiples bolsillos. El jean más versátil de la temporada.',
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'],
    categorySlug: 'jeans',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Azul', 'Negro'],
    stockQuantity: 12,
    isFeatured: true,
    tags: ['cargo', 'wide leg', 'nuevo'],
  },
  {
    name: 'Jean Baggy Classic',
    price: 169000,
    description: 'Jean baggy con corte clásico de los 90s. Denim pesado de alta durabilidad.',
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=800'],
    categorySlug: 'jeans',
    sizes: ['30', '32', '34', '36'],
    colors: ['Azul Claro', 'Azul Oscuro'],
    stockQuantity: 15,
    tags: ['baggy', 'vintage', '90s'],
  },
  {
    name: 'Jogger Tech Fleece',
    price: 139000,
    description: 'Jogger tech fleece ultra cómodo. Diseño slim con bolsillos laterales con cierre.',
    images: ['https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800'],
    categorySlug: 'joggers',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Gris'],
    stockQuantity: 20,
    isFeatured: true,
    tags: ['tech', 'fleece', 'comfort'],
  },
  {
    name: 'Jogger Cargo Street',
    price: 149000,
    description: 'Jogger cargo con múltiples bolsillos. El jogger perfecto para el día a día.',
    images: ['https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=800'],
    categorySlug: 'joggers',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Verde Militar', 'Beige'],
    stockQuantity: 18,
    tags: ['cargo', 'street'],
  },
  {
    name: 'Sneaker Urban Runner',
    price: 289000,
    originalPrice: 350000,
    description: 'Sneaker urbano con tecnología de confort. Suela chunky moderna.',
    images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800'],
    categorySlug: 'tenis',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: ['Blanco', 'Negro'],
    stockQuantity: 10,
    isFeatured: true,
    tags: ['sneaker', 'urban', 'runner'],
  },
  {
    name: 'Gorra Snapback Logo',
    price: 69000,
    description: 'Gorra snapback con logo bordado. Ajuste perfecto.',
    images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800'],
    categorySlug: 'accesorios',
    sizes: ['Única'],
    colors: ['Negro', 'Blanco', 'Rojo'],
    stockQuantity: 25,
    tags: ['gorra', 'snapback', 'logo'],
  },
  {
    name: 'Bolso Crossbody Mini',
    price: 89000,
    description: 'Bolso crossbody compacto para lo esencial. Correa ajustable.',
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800'],
    categorySlug: 'accesorios',
    sizes: ['Única'],
    colors: ['Negro', 'Café'],
    stockQuantity: 15,
    tags: ['bolso', 'crossbody', 'mini'],
  },
];

async function seed() {
  try {
    console.log('🚀 Conectando a MongoDB...');
    await mongoose.connect(MONGODB_URI as string);
    console.log('✅ Conectado a MongoDB');

    // Limpiar colecciones existentes
    console.log('🧹 Limpiando datos existentes...');
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('✅ Datos eliminados');

    // Crear categorías
    console.log('📁 Creando categorías...');
    const categories = await Category.insertMany(categoriesData);
    console.log(`✅ ${categories.length} categorías creadas`);

    // Crear mapa de slugs a IDs
    const categoryMap = new Map(categories.map(c => [c.slug, c._id]));

    // Crear productos
    console.log('📦 Creando productos...');
    const productsWithCategory = productsData.map(({ categorySlug, ...product }) => ({
      ...product,
      category: categoryMap.get(categorySlug),
    }));
    
    const products = await Product.insertMany(productsWithCategory);
    console.log(`✅ ${products.length} productos creados`);

    // Crear usuario admin si no existe
    console.log('👤 Verificando usuario admin...');
    const existingAdmin = await User.findOne({ email: 'admin@tienda.com' });
    
    if (!existingAdmin) {
      // Nota: En producción, usa bcrypt para hashear la contraseña
      const bcrypt = await import('bcryptjs');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      await User.create({
        email: 'admin@tienda.com',
        password: hashedPassword,
        name: 'Administrador',
        role: 'admin',
      });
      console.log('✅ Usuario admin creado');
      console.log('   Email: admin@tienda.com');
      console.log('   Password: admin123');
    } else {
      console.log('ℹ️  Usuario admin ya existe');
    }

    console.log('\n🎉 ¡Seed completado exitosamente!');
    console.log(`   - ${categories.length} categorías`);
    console.log(`   - ${products.length} productos`);

  } catch (error) {
    console.error('❌ Error en seed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Desconectado de MongoDB');
    process.exit(0);
  }
}

seed();
