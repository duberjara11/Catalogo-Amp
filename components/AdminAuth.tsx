'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';

interface AdminSession {
  user: {
    _id: string;
    email: string;
    name: string;
    role: string;
  };
  timestamp: number;
  expiresIn: number;
}

interface AdminAuthProps {
  children: React.ReactNode;
}

export default function AdminAuth({ children }: AdminAuthProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<AdminSession['user'] | null>(null);

  useEffect(() => {
    checkAuth();
  }, [pathname]);

  const checkAuth = () => {
    try {
      const sessionData = localStorage.getItem('admin_session');
      
      if (!sessionData) {
        setIsAuthenticated(false);
        router.push('/admin/login');
        return;
      }

      const session: AdminSession = JSON.parse(sessionData);
      const now = Date.now();
      const sessionAge = now - session.timestamp;

      // Verificar si la sesión expiró
      if (sessionAge > session.expiresIn) {
        localStorage.removeItem('admin_session');
        setIsAuthenticated(false);
        router.push('/admin/login');
        return;
      }

      // Verificar que sea admin
      if (session.user.role !== 'admin') {
        localStorage.removeItem('admin_session');
        setIsAuthenticated(false);
        router.push('/admin/login');
        return;
      }

      setUser(session.user);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Error checking auth:', error);
      localStorage.removeItem('admin_session');
      setIsAuthenticated(false);
      router.push('/admin/login');
    }
  };

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-white animate-spin mx-auto mb-4" />
          <p className="text-dark-400">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated) {
    return null;
  }

  // Authenticated - render children
  return <>{children}</>;
}

// Hook para usar en componentes
export function useAdminAuth() {
  const [user, setUser] = useState<AdminSession['user'] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const sessionData = localStorage.getItem('admin_session');
    if (sessionData) {
      try {
        const session: AdminSession = JSON.parse(sessionData);
        setUser(session.user);
      } catch {
        setUser(null);
      }
    }
    setIsLoading(false);
  }, []);

  const logout = () => {
    localStorage.removeItem('admin_session');
    window.location.href = '/admin/login';
  };

  return { user, isLoading, logout };
}

// Componente de header para admin con logout
export function AdminHeader() {
  const { user, logout } = useAdminAuth();

  return (
    <div className="flex items-center justify-between mb-8 pb-6 border-b border-dark-800">
      <div>
        <p className="text-dark-400 text-sm">
          Bienvenido, <span className="text-white font-medium">{user?.name || 'Admin'}</span>
        </p>
      </div>
      <button
        onClick={logout}
        className="px-4 py-2 text-dark-400 hover:text-white text-sm transition-colors"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
