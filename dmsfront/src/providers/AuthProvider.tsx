'use client';

import React, { createContext, useContext, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/types';
import {
  AUTH_TOKEN_KEY,
  AUTH_USER_KEY,
  AUTH_UNAUTHORIZED_EVENT,
} from '@/services/apiClient';
import { loginWithCredentials } from '@/services/auth.service';
import { usePersistedState } from '@/hooks/usePersistedState';
import { useHydrated } from '@/hooks/useHydrated';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function parseStoredUser(raw: string): User | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const [storedToken] = usePersistedState(AUTH_TOKEN_KEY, '');
  const [storedUserJson] = usePersistedState(AUTH_USER_KEY, '');

  const token = hydrated && storedToken ? storedToken : null;
  const user = useMemo(
    () => (hydrated ? parseStoredUser(storedUserJson) : null),
    [hydrated, storedUserJson]
  );

  const login = useCallback(async (username: string, password: string) => {
    const session = await loginWithCredentials({ username, password });

    localStorage.setItem(AUTH_TOKEN_KEY, session.token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(session.user));
    window.dispatchEvent(new Event(`dms-store-${AUTH_TOKEN_KEY}`));
    window.dispatchEvent(new Event(`dms-store-${AUTH_USER_KEY}`));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    window.dispatchEvent(new Event(`dms-store-${AUTH_TOKEN_KEY}`));
    window.dispatchEvent(new Event(`dms-store-${AUTH_USER_KEY}`));
    router.push('/');
  }, [router]);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [logout]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      token,
      isAuthenticated: hydrated && !!(user && token),
      isLoading: !hydrated,
      login,
      logout,
    }),
    [user, token, hydrated, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
