import { NextRequest, NextResponse } from 'next/server';

// Credenciales de desarrollo (cuando no hay MongoDB)
const DEV_ADMIN = {
  email: 'admin@tienda.com',
  password: 'admin123',
  user: {
    _id: 'dev-admin-001',
    email: 'admin@tienda.com',
    name: 'Administrador',
    role: 'admin',
  },
};

// POST /api/auth - Login simple
export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }

    // Intentar conectar a MongoDB si está disponible
    if (process.env.MONGODB_URI) {
      try {
        const dbConnect = (await import('@/lib/db')).default;
        const User = (await import('@/lib/models/User')).default;
        
        await dbConnect();

        // Buscar usuario con contraseña
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
          return NextResponse.json(
            { success: false, error: 'Credenciales inválidas' },
            { status: 401 }
          );
        }

        // Verificar contraseña
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
          return NextResponse.json(
            { success: false, error: 'Credenciales inválidas' },
            { status: 401 }
          );
        }

        // Verificar si es admin
        if (user.role !== 'admin') {
          return NextResponse.json(
            { success: false, error: 'No tienes permisos de administrador' },
            { status: 403 }
          );
        }

        // Devolver usuario sin contraseña
        const userResponse = {
          _id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
        };

        return NextResponse.json({
          success: true,
          data: userResponse,
          message: 'Login exitoso',
        });
      } catch (dbError) {
        console.log('MongoDB no disponible, usando credenciales de desarrollo');
      }
    }

    // Fallback: Credenciales de desarrollo
    if (email === DEV_ADMIN.email && password === DEV_ADMIN.password) {
      return NextResponse.json({
        success: true,
        data: DEV_ADMIN.user,
        message: 'Login exitoso (modo desarrollo)',
      });
    }

    return NextResponse.json(
      { success: false, error: 'Credenciales inválidas' },
      { status: 401 }
    );

  } catch (error: any) {
    console.error('Error in auth:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Error de autenticación' },
      { status: 500 }
    );
  }
}

// GET /api/auth - Verificar sesión (simplificado)
export async function GET(request: NextRequest) {
  // En una implementación real, verificarías un JWT o cookie de sesión
  // Por ahora, simplemente devolvemos una respuesta para mantener la arquitectura
  return NextResponse.json({
    success: true,
    message: 'Auth endpoint disponible',
  });
}
