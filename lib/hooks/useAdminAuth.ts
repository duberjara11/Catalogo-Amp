'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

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

interface UseAdminAuthReturn {
  user: AdminSession['user'] | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (session: AdminSession) => void;
  logout: () => void;
  checkAuth: () => boolean;
}

const SESSION_KEY = 'admin_session';

export function useAdminAuth(): UseAdminAuthReturn {
  const [user, setUser] = useState<AdminSession['user'] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const checkAuth = useCallback((): boolean => {
    try {
      const sessionData = localStorage.getItem(SESSION_KEY);
      
      if (!sessionData) {
        return false;
      }

      const session: AdminSession = JSON.parse(sessionData);
      const now = Date.now();
      const sessionAge = now - session.timestamp;

      // Verificar si la sesión expiró
      if (sessionAge > session.expiresIn) {
        localStorage.removeItem(SESSION_KEY);
        return false;
      }

      // Verificar que sea admin
      if (session.user.role !== 'admin') {
        localStorage.removeItem(SESSION_KEY);
        return false;
      }

      setUser(session.user);
      return true;
    } catch (error) {
      console.error('Error checking auth:', error);
      localStorage.removeItem(SESSION_KEY);
      return false;
    }
  }, []);

  useEffect(() => {
    checkAuth();
    setIsLoading(false);
  }, [checkAuth]);

  const login = useCallback((session: AdminSession) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    router.push('/admin/login');
  }, [router]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    checkAuth,
  };
}
