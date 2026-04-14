'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Lock, Mail, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        // Guardar sesión en localStorage (temporal hasta implementar JWT/NextAuth)
        localStorage.setItem('admin_session', JSON.stringify({
          user: data.data,
          timestamp: Date.now(),
          expiresIn: 24 * 60 * 60 * 1000, // 24 horas
        }));
        
        router.push('/admin');
        router.refresh();
      } else {
        setError(data.error || 'Credenciales inválidas');
      }
    } catch (err) {
      setError('Error de conexión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  // Credenciales de desarrollo (remover en producción)
  const fillDevCredentials = () => {
    setEmail('admin@tienda.com');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4">
            <ShoppingBag className="w-8 h-8 text-dark-900" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white uppercase tracking-wider">
            Admin Panel
          </h1>
          <p className="text-dark-400 mt-2">
            Ingresa tus credenciales para continuar
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-dark-900 rounded-2xl p-8 border border-dark-800">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Email */}
          <div className="mb-6">
            <label className="block text-dark-300 text-sm font-medium mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="admin@tienda.com"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-dark-300 text-sm font-medium mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-12 pr-12 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-white text-dark-900 font-bold rounded-xl hover:bg-dark-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Ingresando...
              </>
            ) : (
              'Ingresar'
            )}
          </button>

          {/* Dev mode helper - Remover en producción */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-6 pt-6 border-t border-dark-800">
              <p className="text-dark-500 text-xs text-center mb-3">
                Modo desarrollo
              </p>
              <button
                type="button"
                onClick={fillDevCredentials}
                className="w-full py-2 text-dark-400 text-sm hover:text-white transition-colors"
              >
                Usar credenciales de prueba
              </button>
            </div>
          )}
        </form>

        {/* Back to store */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-dark-400 hover:text-white text-sm transition-colors"
          >
            ← Volver a la tienda
          </a>
        </div>
      </div>
    </div>
  );
}
