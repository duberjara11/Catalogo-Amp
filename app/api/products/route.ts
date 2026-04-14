import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/lib/models/Product';
import Category from '@/lib/models/Category';
import { SAMPLE_PRODUCTS, getSampleProductsByCategory, getFeaturedSampleProducts } from '@/lib/data';

// GET /api/products - Obtener productos con filtros
export async function GET(request: NextRequest) {
  try {
    const db = await dbConnect();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const limit = parseInt(searchParams.get('limit') || '20');
    const page = parseInt(searchParams.get('page') || '1');
    const sort = searchParams.get('sort') || '-createdAt';
    const search = searchParams.get('search');
    const exclude = searchParams.get('exclude');

    // Si no hay conexión a MongoDB, usar datos de ejemplo centralizados
    if (!db) {
      let filtered = featured === 'true' 
        ? getFeaturedSampleProducts(limit) 
        : [...SAMPLE_PRODUCTS];

      if (category && category !== 'all') {
        filtered = getSampleProductsByCategory(category);
      }

      return NextResponse.json({
        success: true,
        data: filtered.slice(0, limit),
        pagination: { page: 1, limit, total: filtered.length, pages: 1 },
      });
    }

    // Construir query
    const query: any = { isActive: true };

    if (category && category !== 'all') {
      // Buscar categoría por slug
      const categoryDoc = await Category.findOne({ slug: category });
      if (categoryDoc) {
        query.category = categoryDoc._id;
      }
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    if (search) {
      query.$text = { $search: search };
    }

    if (exclude) {
      query._id = { $ne: exclude };
    }

    // Ejecutar query
    const skip = (page - 1) * limit;
    
    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(query),
    ]);

    return NextResponse.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Error al obtener productos' },
      { status: 500 }
    );
  }
}

// POST /api/products - Crear nuevo producto
export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();

    // Validación básica
    if (!body.name || !body.price || !body.description || !body.category) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Crear producto
    const product = await Product.create(body);
    
    // Poblar categoría antes de devolver
    await product.populate('category', 'name slug');

    return NextResponse.json(
      { success: true, data: product, message: 'Producto creado exitosamente' },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating product:', error);
    
    // Error de validación de Mongoose
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e: any) => e.message);
      return NextResponse.json(
        { success: false, error: messages.join(', ') },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Error al crear producto' },
      { status: 500 }
    );
  }
}
