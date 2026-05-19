import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiService } from '@/services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('jwt_token'));
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      const userData = await apiService.getMe();
      setUser(userData);
    } catch {
      localStorage.removeItem('jwt_token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchUser(); }, [fetchUser]);

  const login = async (email, password) => {
    const res = await apiService.login(email, password);
    localStorage.setItem('jwt_token', res.token);
    setToken(res.token);
    const userData = await apiService.getMe();
    setUser(userData);
    return userData;
  };

  const register = async (data) => {
    return await apiService.register(data);
  };

  const logout = async () => {
    try {
      await apiService.logout();
    } catch (err) {}
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
