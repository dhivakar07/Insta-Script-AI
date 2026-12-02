import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchMe, loginUser, registerUser } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('instascript_user');
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('instascript_token');
    if (!token) {
      setLoading(false);
      return;
    }
    fetchMe()
      .then(({ data }) => {
        setUser(data.user);
        localStorage.setItem('instascript_user', JSON.stringify(data.user));
      })
      .catch(() => {
        localStorage.removeItem('instascript_token');
        localStorage.removeItem('instascript_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const persist = (token, nextUser) => {
    localStorage.setItem('instascript_token', token);
    localStorage.setItem('instascript_user', JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const login = async (payload) => {
    const { data } = await loginUser(payload);
    persist(data.token, data.user);
  };

  const register = async (payload) => {
    const { data } = await registerUser(payload);
    persist(data.token, data.user);
  };

  const logout = () => {
    localStorage.removeItem('instascript_token');
    localStorage.removeItem('instascript_user');
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, setUser, loading, login, register, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
