# 📡 API Reference

## StreetWear Catalog - REST API

Base URL: `/api`

---

## Productos

### GET /api/products

Obtiene lista de productos con filtros.

**Query Parameters:**
| Param | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| category | string | - | Slug de categoría |
| featured | boolean | - | Solo productos destacados |
| limit | number | 20 | Límite de resultados |
| page | number | 1 | Página actual |
| sort | string | -createdAt | Ordenamiento |
| search | string | - | Búsqueda de texto |
| exclude | string | - | ID a excluir |

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

### GET /api/products/[id]

Obtiene un producto por ID.

### POST /api/products

Crea un nuevo producto.

**Body:**
```json
{
  "name": "Camiseta Urban",
  "price": 89000,
  "description": "Descripción...",
  "category": "category_id",
  "images": ["url1", "url2"],
  "sizes": ["S", "M", "L"],
  "colors": ["Negro", "Blanco"]
}
```

### PUT /api/products/[id]

Actualiza un producto existente.

### DELETE /api/products/[id]

Elimina un producto.

---

## Categorías

### GET /api/categories

Obtiene todas las categorías.

**Query Parameters:**
| Param | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| includeInactive | boolean | false | Incluir categorías inactivas |

### POST /api/categories

Crea una nueva categoría.

---

## Autenticación

### POST /api/auth

Login de administrador.

**Body:**
```json
{
  "email": "admin@tienda.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "email": "admin@tienda.com",
    "name": "Admin",
    "role": "admin"
  }
}
```

---

## Upload

### POST /api/upload

Sube una imagen a Cloudinary.

**Body:** `FormData` con campo `file`

**Response:**
```json
{
  "success": true,
  "data": {
    "url": "https://res.cloudinary.com/...",
    "publicId": "...",
    "width": 1200,
    "height": 1600
  }
}
```

### DELETE /api/upload

Elimina una imagen de Cloudinary.

**Query Parameters:**
| Param | Tipo | Descripción |
|-------|------|-------------|
| publicId | string | ID público de la imagen |

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| 200 | OK |
| 201 | Creado |
| 400 | Bad Request - Datos inválidos |
| 401 | No autorizado |
| 403 | Prohibido |
| 404 | No encontrado |
| 500 | Error del servidor |

---

## Estructura de Error

```json
{
  "success": false,
  "error": "Mensaje de error descriptivo"
}
```
