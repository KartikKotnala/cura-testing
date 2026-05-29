import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  clearSession,
  fetchCurrentUser,
  getStoredSession,
  getStoredToken,
  loginUser,
  logoutUser as apiLogout,
  registerUser,
  type LoginPayload,
  type RegisterPayload,
} from '../services/authService';
import type { User } from '../types';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const bootstrap = useCallback(async () => {
    try {
      const storedToken = await getStoredToken();
      const storedUser = await getStoredSession();

      if (!storedToken) {
        setUser(null);
        setToken(null);
        return;
      }

      setToken(storedToken);
      if (storedUser) {
        setUser(storedUser);
      }

      try {
        const me = await fetchCurrentUser(storedToken);
        setUser(me);
      } catch {
        await clearSession();
        setUser(null);
        setToken(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const login = async (payload: LoginPayload) => {
    const auth = await loginUser(payload);
    setToken(auth.token);
    setUser(auth.user);
  };

  const register = async (payload: RegisterPayload) => {
    const auth = await registerUser(payload);
    setToken(auth.token);
    setUser(auth.user);
  };

  const logout = async () => {
    const t = token ?? (await getStoredToken());
    if (t) {
      try {
        await apiLogout(t);
      } catch {
        /* clear locally even if API fails */
      }
    }
    await clearSession();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
