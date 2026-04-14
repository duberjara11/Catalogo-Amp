# 🛍️ StreetWear Catalog - Catálogo Digital

> **¿Qué es este proyecto?**  
> Es una tienda online de ropa urbana (streetwear) donde los clientes pueden ver productos y comprar directamente por WhatsApp. No hay carrito de compras tradicional - es un catálogo digital con contacto directo.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-47A248?style=flat-square&logo=mongodb)

---

## 📋 Tabla de Contenidos

1. [¿Cómo funciona la aplicación?](#-cómo-funciona-la-aplicación)
2. [Características principales](#-características-principales)
3. [Estructura del proyecto explicada](#-estructura-del-proyecto-explicada)
4. [Flujo de datos](#-flujo-de-datos)
5. [Configuración inicial](#-configuración-inicial)
6. [Comandos disponibles](#-comandos-disponibles)
7. [Variables de entorno](#-variables-de-entorno)
8. [Base de datos](#-base-de-datos)

---

## 🎯 ¿Cómo funciona la aplicación?

### Para el CLIENTE (usuario que compra):

```
┌─────────────────────────────────────────────────────────────────┐
│  1. ENTRA A LA WEB                                              │
│     └── Ve la página principal con categorías y productos       │
│                                                                 │
│  2. NAVEGA POR CATEGORÍAS                                       │
│     └── Ejemplo: Click en "Camisetas" → ve todas las camisetas  │
│                                                                 │
│  3. VE UN PRODUCTO                                              │
│     └── Click en producto → ve fotos, precios, tallas, colores  │
│                                                                 │
│  4. COMPRA POR WHATSAPP                                         │
│     └── Click en "Comprar por WhatsApp" → abre chat con mensaje │
│         automático que dice qué producto quiere comprar         │
└─────────────────────────────────────────────────────────────────┘
```

### Para el ADMINISTRADOR (dueño de la tienda):

```
┌─────────────────────────────────────────────────────────────────┐
│  1. INICIA SESIÓN                                               │
│     └── Va a /admin/login y pone su email y contraseña          │
│                                                                 │
│  2. GESTIONA PRODUCTOS                                          │
│     ├── Crear nuevos productos                                  │
│     ├── Editar productos existentes                             │
│     ├── Activar/desactivar productos                            │
│     └── Eliminar productos                                      │
│                                                                 │
│  3. GESTIONA CATEGORÍAS                                         │
│     └── Crear, editar y ordenar categorías                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## ✨ Características principales

| Característica | Descripción |
|----------------|-------------|
| 🌙 **Tema oscuro** | Diseño moderno con colores oscuros, perfecto para streetwear |
| 📱 **Mobile-first** | Se ve bien en celulares, tablets y computadoras |
| 💬 **WhatsApp** | Botón de compra que abre WhatsApp con mensaje pre-escrito |
| 🔐 **Panel Admin** | Área privada para gestionar productos y categorías |
| 🖼️ **Cloudinary** | Las imágenes se suben a la nube (no ocupa espacio en servidor) |
| 🚀 **Vercel Ready** | Listo para publicar gratis en Vercel |
| 📦 **Sin BD funciona** | Si no hay MongoDB, muestra datos de ejemplo |

---

## 📁 Estructura del proyecto explicada

### 📂 Carpeta `app/` - Las páginas de la web

Esta carpeta contiene todas las páginas que el usuario puede visitar:

```
app/
│
├── page.tsx              ← 🏠 PÁGINA PRINCIPAL (lo que ve al entrar a la web)
│                            Muestra: categorías destacadas + productos destacados
│
├── layout.tsx            ← 📐 PLANTILLA GENERAL
│                            Define: navbar, footer, estilos globales
│                            (se aplica a TODAS las páginas)
│
├── loading.tsx           ← ⏳ PANTALLA DE CARGA
│                            Se muestra mientras carga una página
│
├── error.tsx             ← ❌ PÁGINA DE ERROR
│                            Se muestra si algo falla
│
├── not-found.tsx         ← 🔍 PÁGINA 404
│                            Se muestra si la URL no existe
│
├── category/
│   └── [slug]/
│       └── page.tsx      ← 📂 PÁGINA DE CATEGORÍA
│                            Ejemplo: /category/camisetas
│                            Muestra todos los productos de esa categoría
│
├── product/
│   └── [id]/
│       └── page.tsx      ← 👕 PÁGINA DE PRODUCTO
│                            Ejemplo: /product/123abc
│                            Muestra detalle completo del producto
│
└── admin/                ← 🔐 ÁREA DE ADMINISTRACIÓN (privada)
    ├── page.tsx          ← Panel principal (lista de productos)
    ├── login/
    │   └── page.tsx      ← Formulario de login
    ├── new/
    │   └── page.tsx      ← Crear nuevo producto
    ├── edit/
    │   └── [id]/
    │       └── page.tsx  ← Editar producto existente
    └── categories/
        └── page.tsx      ← Gestionar categorías
```

### 📂 Carpeta `app/api/` - El "backend" (servidor)

Aquí están las APIs que manejan los datos:

```
app/api/
│
├── products/
│   ├── route.ts          ← GET: obtener productos / POST: crear producto
│   └── [id]/
│       └── route.ts      ← GET/PUT/DELETE: un producto específico
│
├── categories/
│   └── route.ts          ← GET: obtener categorías / POST: crear categoría
│
├── auth/
│   └── route.ts          ← POST: verificar login del admin
│
└── upload/
    └── route.ts          ← POST: subir imágenes a Cloudinary
```

### 📂 Carpeta `components/` - Piezas reutilizables

Son como "bloques de LEGO" que se usan en varias páginas:

```
components/
│
├── Navbar.tsx            ← Barra de navegación superior
│                            (logo, menú, enlaces)
│
├── Footer.tsx            ← Pie de página
│                            (redes sociales, info de contacto)
│
├── CategoryCard.tsx      ← Tarjeta de categoría
│                            (imagen + nombre, clickeable)
│
├── ProductCard.tsx       ← Tarjeta de producto
│                            (foto, nombre, precio, botón WhatsApp)
│
├── ProductGrid.tsx       ← Grid que muestra múltiples ProductCard
│                            (organiza los productos en cuadrícula)
│
├── WhatsAppButton.tsx    ← Botón de WhatsApp
│                            (genera link con mensaje automático)
│
├── AdminAuth.tsx         ← Protección del área admin
│                            (verifica que el usuario esté logueado)
│
├── AdminForm.tsx         ← Formulario para crear/editar productos
│                            (campos de nombre, precio, imágenes, etc.)
│
└── index.ts              ← Archivo que exporta todos los componentes
                            (facilita las importaciones)
```

### 📂 Carpeta `lib/` - Lógica y configuración

```
lib/
│
├── db.ts                 ← 🔌 CONEXIÓN A MONGODB
│                            Función que conecta a la base de datos
│
├── types.ts              ← 📝 TIPOS DE TYPESCRIPT
│                            Define la estructura de productos, categorías, etc.
│
└── models/               ← 📊 MODELOS DE MONGOOSE
    ├── Product.ts        ← Estructura de un producto en la BD
    ├── Category.ts       ← Estructura de una categoría en la BD
    └── User.ts           ← Estructura de un usuario admin en la BD
```

### 📂 Otras carpetas importantes

```
public/                   ← Archivos estáticos (imágenes, favicon, etc.)
styles/                   ← Estilos CSS globales
scripts/                  ← Scripts útiles (seed de BD, hash contraseñas)
mongodb_seeds/            ← Datos iniciales para la base de datos
```

---

## 🔄 Flujo de datos

### Cuando un usuario entra a ver productos:

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│   USUARIO    │ ──▶  │   PÁGINA     │ ──▶  │     API      │
│  (navegador) │      │  (app/*.tsx) │      │ (app/api/*) │
└──────────────┘      └──────────────┘      └──────────────┘
                                                   │
                                                   ▼
                                           ┌──────────────┐
                                           │   MONGODB    │
                                           │ (base datos) │
                                           └──────────────┘
```

**Ejemplo paso a paso:**

1. Usuario entra a `tusitio.com/category/camisetas`
2. La página `app/category/[slug]/page.tsx` se carga
3. Esta página llama a `fetch('/api/products?category=camisetas')`
4. La API `app/api/products/route.ts` busca en MongoDB
5. MongoDB devuelve los productos de la categoría "camisetas"
6. La página muestra los productos al usuario

### Cuando el admin crea un producto:

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│    ADMIN     │ ──▶  │  FORMULARIO  │ ──▶  │     API      │
│  (navegador) │      │ (AdminForm)  │      │ POST /api/   │
└──────────────┘      └──────────────┘      │   products   │
                                            └──────────────┘
                                                   │
                      ┌──────────────┐             │
                      │  CLOUDINARY  │ ◀───────────┤ (si hay imágenes)
                      │  (imágenes)  │             │
                      └──────────────┘             ▼
                                           ┌──────────────┐
                                           │   MONGODB    │
                                           │   (guarda)   │
                                           └──────────────┘
```

---

## ⚙️ Configuración inicial

### Paso 1: Instalar dependencias

```bash
npm install
```

### Paso 2: Crear archivo de configuración

Crea un archivo llamado `.env.local` en la raíz del proyecto:

```env
# Conexión a MongoDB Atlas
MONGODB_URI=mongodb+srv://USUARIO:PASSWORD@cluster.mongodb.net/Catalogo

# Configuración de autenticación
NEXTAUTH_SECRET=una-clave-secreta-muy-larga-de-32-caracteres
NEXTAUTH_URL=http://localhost:3000

# Número de WhatsApp (sin espacios ni guiones)
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567

# Cloudinary (para subir imágenes)
CLOUDINARY_CLOUD_NAME=tu-cloud-name
CLOUDINARY_API_KEY=tu-api-key
CLOUDINARY_API_SECRET=tu-api-secret
```

### Paso 3: Configurar la base de datos

Sigue las instrucciones en `mongodb_seeds/INSTRUCCIONES.txt` para crear las colecciones en MongoDB Atlas.

### Paso 4: Iniciar el servidor

```bash
npm run dev
```

Abre http://localhost:3000 en tu navegador.

---

## 🖥️ Comandos disponibles

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Inicia el servidor en modo desarrollo (http://localhost:3000) |
| `npm run build` | Compila el proyecto para producción |
| `npm run start` | Inicia el servidor en modo producción |
| `npm run lint` | Revisa errores de código |
| `npm run seed` | Carga datos iniciales en la base de datos |

---

## 🔑 Variables de entorno

| Variable | Obligatoria | Descripción |
|----------|-------------|-------------|
| `MONGODB_URI` | ✅ Sí | URL de conexión a MongoDB Atlas |
| `NEXTAUTH_SECRET` | ✅ Sí | Clave secreta para sesiones (mínimo 32 caracteres) |
| `NEXTAUTH_URL` | ✅ Sí | URL de tu sitio (localhost o producción) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | ✅ Sí | Número de WhatsApp con código de país |
| `CLOUDINARY_CLOUD_NAME` | ⚠️ Opcional | Nombre de tu cuenta Cloudinary |
| `CLOUDINARY_API_KEY` | ⚠️ Opcional | API Key de Cloudinary |
| `CLOUDINARY_API_SECRET` | ⚠️ Opcional | API Secret de Cloudinary |

> **Nota:** Si no configuras Cloudinary, las imágenes no se podrán subir pero el resto funciona.

---

## 🗄️ Base de datos

### Colecciones (tablas)

El proyecto usa 3 colecciones en MongoDB:

#### 1. `users` - Usuarios administradores

```javascript
{
  _id: ObjectId,           // ID único automático
  email: "admin@...",      // Email para login
  password: "hash...",     // Contraseña encriptada (bcrypt)
  name: "Administrador",   // Nombre para mostrar
  role: "admin",           // Rol (admin o user)
  isActive: true           // Si está activo
}
```

#### 2. `categories` - Categorías de productos

```javascript
{
  _id: ObjectId,
  name: "Camisetas",           // Nombre visible
  slug: "camisetas",           // URL amigable
  image: "/images/cat.jpg",    // Imagen de la categoría
  description: "...",          // Descripción opcional
  order: 1,                    // Orden de aparición
  isActive: true               // Si está visible
}
```

#### 3. `products` - Productos

```javascript
{
  _id: ObjectId,
  name: "Camiseta Oversize",   // Nombre del producto
  slug: "camiseta-oversize",   // URL amigable
  price: 89000,                // Precio en COP
  originalPrice: 120000,       // Precio original (para descuentos)
  description: "...",          // Descripción
  images: ["url1", "url2"],    // Array de URLs de imágenes
  category: ObjectId,          // Referencia a categoría
  sizes: ["S", "M", "L"],      // Tallas disponibles
  colors: ["Negro", "Blanco"], // Colores disponibles
  inStock: true,               // Si hay stock
  stockQuantity: 15,           // Cantidad en stock
  isFeatured: true,            // Si es producto destacado
  isActive: true,              // Si está visible
  tags: ["nuevo", "oferta"]    // Etiquetas para búsqueda
}
```

---

## 📱 Integración WhatsApp

Cuando el usuario hace click en "Comprar por WhatsApp", se abre WhatsApp con un mensaje automático:

```
¡Hola! 👋 Me interesa este producto:

📦 Camiseta Oversize Urban Black
💰 Precio: $89.000 COP

Vi este producto en su catálogo web y me gustaría comprarlo. ¿Está disponible?
```

El número de WhatsApp se configura en `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567
```

> Formato: código de país + número (sin espacios ni guiones)

---

## 🚀 Deploy en Vercel

1. Sube tu código a GitHub
2. Conecta tu repositorio en [vercel.com](https://vercel.com)
3. Agrega las variables de entorno en Vercel
4. ¡Listo! Tu tienda estará online

---

## 🆘 Solución de problemas

### "MongoDB no configurado - usando datos de ejemplo"

**Causa:** No existe la variable `MONGODB_URI` en `.env.local`

**Solución:** Crea el archivo `.env.local` con tu conexión a MongoDB

### "Error al conectar a MongoDB"

**Causas posibles:**
- La IP de tu computadora no está en la whitelist de MongoDB Atlas
- Usuario/contraseña incorrectos
- El cluster está pausado

### "Las imágenes no se suben"

**Causa:** Cloudinary no está configurado

**Solución:** Agrega las variables `CLOUDINARY_*` a `.env.local`

### "No puedo entrar al admin"

**Credenciales por defecto:**
- Email: `admin@medellinclothing.com`
- Password: `Admin123!`

---

## 👨‍💻 Tecnologías usadas

| Tecnología | Para qué se usa |
|------------|-----------------|
| **Next.js 14** | Framework principal (React + servidor) |
| **TypeScript** | JavaScript con tipos (menos errores) |
| **Tailwind CSS** | Estilos CSS rápidos |
| **MongoDB** | Base de datos (NoSQL) |
| **Mongoose** | Modelos y validaciones para MongoDB |
| **Cloudinary** | Almacenamiento de imágenes en la nube |
| **bcryptjs** | Encriptar contraseñas |
| **lucide-react** | Iconos bonitos |

---

## 📝 Licencia

Este proyecto es privado y de uso exclusivo para el negocio.

---

**¿Dudas?** Revisa los archivos en `mongodb_seeds/` para más información sobre la base de datos.
    Category.ts         → Modelo de categoría
    User.ts             → Modelo de usuario

/scripts
  seed.ts               → Script para poblar la BD
```

## 🚀 Instalación

### 1. Clonar y configurar

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local
```

### 2. Configurar variables de entorno

Edita `.env.local` con tus credenciales:

```env
# MongoDB Atlas
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/catalogo

# NextAuth
NEXTAUTH_SECRET=tu-secret-muy-seguro-32-caracteres
NEXTAUTH_URL=http://localhost:3000

# WhatsApp (número con código de país)
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567

# Cloudinary (opcional, para subir imágenes)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=tu-cloud-name
CLOUDINARY_API_KEY=tu-api-key
CLOUDINARY_API_SECRET=tu-api-secret
```

### 3. Poblar base de datos (opcional)

```bash
npm run seed
```

Esto creará:
- 6 categorías de ejemplo
- 12 productos de ejemplo
- Usuario admin: `admin@tienda.com` / `admin123`

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## 📦 Deploy en Vercel

### 1. Crear proyecto en Vercel

1. Ve a [vercel.com](https://vercel.com) y crea una cuenta
2. Importa tu repositorio de GitHub
3. Configura las variables de entorno en la sección "Environment Variables"

### 2. Variables de entorno en Vercel

Agrega las mismas variables de `.env.local`:

| Variable | Descripción |
|----------|-------------|
| `MONGODB_URI` | URI de MongoDB Atlas |
| `NEXTAUTH_SECRET` | Secret para autenticación |
| `NEXTAUTH_URL` | URL de producción (ej: https://tu-app.vercel.app) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Nombre de cloud de Cloudinary |
| `CLOUDINARY_API_KEY` | API Key de Cloudinary |
| `CLOUDINARY_API_SECRET` | API Secret de Cloudinary |

### 3. Deploy

```bash
# Deploy directo desde CLI
npx vercel --prod

# O simplemente haz push a tu rama main
git push origin main
```

## 🗄️ Configurar MongoDB Atlas

1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea un cluster gratuito (M0)
3. Crea un usuario de base de datos
4. Añade tu IP a la lista blanca (o 0.0.0.0/0 para permitir todas)
5. Obtén la URI de conexión y reemplaza `<password>` con tu contraseña

## ☁️ Configurar Cloudinary (Opcional)

Para subir imágenes de productos:

1. Crea una cuenta en [Cloudinary](https://cloudinary.com)
2. Ve al Dashboard y copia:
   - Cloud name
   - API Key
   - API Secret

## 💬 Configurar WhatsApp

El botón de WhatsApp genera enlaces tipo:
```
https://wa.me/573001234567?text=Hola,%20me%20interesa...
```

Cambia `NEXT_PUBLIC_WHATSAPP_NUMBER` por tu número real con código de país.

## 🔮 Preparación para Google Drive (Futuro)

La arquitectura está preparada para integración futura con Google Drive:

- Campos `googleDriveId` y `googleDriveFolderId` en el modelo Product
- Variables de entorno preparadas en `.env.example`
- Configuración de imágenes remotas en `next.config.js`

Para implementar, se necesitaría:
1. Configurar Google Cloud Console
2. Habilitar Drive API
3. Crear endpoint `/api/sync/google-drive`
4. Implementar sincronización automática

## 📱 Flujo de la Aplicación

```
Usuario → Home → Categorías → Productos → Detalle → WhatsApp → Venta
                                            ↓
Admin → Login → Dashboard → CRUD Productos/Categorías
```

## 🎨 Personalización

### Colores

Edita `tailwind.config.ts`:

```ts
colors: {
  dark: {
    950: '#0d0d0d', // Fondo principal
    900: '#1a1a1a', // Tarjetas
    // ...
  },
}
```

### Tipografías

Las fuentes se cargan desde Google Fonts en `globals.css`:
- **Inter** - Texto general
- **Oswald** - Títulos y headings

### WhatsApp Message

Personaliza el mensaje en `lib/types.ts`:

```ts
export function generateWhatsAppLink(product: ProductType): string {
  const message = encodeURIComponent(
    `¡Hola! 👋 Me interesa:\n${product.name}\n$${product.price}`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
```

## 📄 Licencia

MIT © 2026

---

**Desarrollado con ❤️ para negocios locales de moda urbana**
