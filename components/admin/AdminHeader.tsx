'use client';

import { useAdminAuth } from '@/lib/hooks';

export default function AdminHeader() {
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
