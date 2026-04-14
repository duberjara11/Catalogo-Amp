# 📦 Estructura de Base de Datos

## Catálogo StreetWear - MongoDB + Mongoose

---

## 1. Colección: Users

**Descripción:** Almacena los usuarios administradores del sistema  
**Nombre en MongoDB:** `users`

### Estructura

```typescript
{
  _id: ObjectId,           // Auto-generado
  email: string,           // Único, requerido, lowercase
  password: string,        // Requerido, encriptado con bcrypt, mín 6 caracteres
  name: string,            // Requerido
  role: 'admin' | 'user',  // Default: 'user'
  isActive: boolean,       // Default: true
  createdAt: Date,         // Auto
  updatedAt: Date          // Auto
}
```

### Índices
- `{ email: 1 }` - Búsqueda por email

### Validaciones
- Email debe ser único
- Password mínimo 6 caracteres
- Password se encripta con bcrypt (salt: 12)

---

## 2. Colección: Categories

**Descripción:** Categorías de productos del catálogo  
**Nombre en MongoDB:** `categories`

### Estructura

```typescript
{
  _id: ObjectId,
  name: string,            // Requerido, máx 50 caracteres
  slug: string,            // Requerido, único, lowercase
  image: string,           // Default: '/images/placeholder-category.jpg'
  description?: string,    // Opcional, máx 200 caracteres
  order: number,           // Default: 0
  isActive: boolean,       // Default: true
  createdAt: Date,
  updatedAt: Date
}
```

### Índices
- `{ slug: 1 }` - Búsquedas por URL
- `{ isActive: 1, order: 1 }` - Listar categorías activas ordenadas

---

## 3. Colección: Products

**Descripción:** Productos del catálogo  
**Nombre en MongoDB:** `products`

### Estructura

```typescript
{
  _id: ObjectId,
  name: string,              // Requerido, máx 100 caracteres
  slug: string,              // Único, auto-generado
  price: number,             // Requerido, mín 0
  originalPrice?: number,    // Opcional, para descuentos
  description: string,       // Requerido, máx 1000 caracteres
  images: string[],          // Máx 10 imágenes
  category: ObjectId,        // Ref a Category
  sizes: string[],           // ['S', 'M', 'L', 'XL', etc.]
  colors: string[],          // ['Negro', 'Blanco', etc.]
  inStock: boolean,          // Default: true
  stockQuantity: number,     // Default: 0
  isFeatured: boolean,       // Default: false
  isActive: boolean,         // Default: true
  tags: string[],
  createdAt: Date,
  updatedAt: Date
}
```

### Índices
- `{ category: 1, isActive: 1 }` - Productos por categoría
- `{ slug: 1 }` - Búsqueda por slug
- `{ isFeatured: 1, isActive: 1 }` - Productos destacados
- `{ isActive: 1, createdAt: -1 }` - Productos recientes
- `{ name: 'text', description: 'text', tags: 'text' }` - Búsqueda de texto

---

## Credenciales de Desarrollo

Para desarrollo sin MongoDB configurado:

```json
{
  "email": "admin@tienda.com",
  "password": "admin123"
}
```

---

## Variables de Entorno

```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/streetwear
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=tu-cloud-name
CLOUDINARY_API_KEY=tu-api-key
CLOUDINARY_API_SECRET=tu-api-secret
```

---

## Comandos Útiles

```bash
# Poblar base de datos
npm run seed

# Hash de password
npx tsx scripts/hash-password.ts
```
