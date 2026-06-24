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

      // Show stored user immediately so navigation can proceed
      setToken(storedToken);
      if (storedUser) {
        setUser(storedUser);
      }

      // Try to refresh from server — but don't wipe session on network failure
      try {
        const me = await fetchCurrentUser(storedToken);
        setUser(me);
      } catch (err: any) {
        const status = err?.status as number | undefined;
        // Only clear session on explicit auth rejection (401/403)
        // Network errors (no status, or ECONNREFUSED) keep the stored user
        if (status === 401 || status === 403) {
          await clearSession();
          setUser(null);
          setToken(null);
        }
        // Otherwise: keep storedUser — the backend may just be unreachable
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
