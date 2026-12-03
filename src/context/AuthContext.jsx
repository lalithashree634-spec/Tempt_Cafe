import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, getStoredAuthToken, setStoredAuthToken } from '../js/services/api.js';

const AuthContext = createContext(null);

/** Authentication provider managing SQLite-backed user sessions. */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(() => Boolean(getStoredAuthToken()));

  useEffect(() => {
    const token = getStoredAuthToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    authApi
      .me()
      .then((res) => {
        if (!cancelled) {
          setUser(res.user);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStoredAuthToken('');
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCheckingAuth(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const res = await authApi.login(credentials);
    setStoredAuthToken(res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const logout = useCallback(() => {
    setStoredAuthToken('');
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      checkingAuth,
      login,
      logout,
    }),
    [user, checkingAuth, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
