import React, { createContext, useContext, useState, useCallback } from 'react';
import { authService, UserInfo } from '../services/api';

interface AuthContextType {
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const checkAuth = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Verifica se há um token na URL
      const tokenFromUrl = authService.getTokenFromUrl();
      if (tokenFromUrl) {
        authService.setToken(tokenFromUrl);
        window.history.replaceState({}, document.title, window.location.pathname);
      }

      // Se há um token, tenta obter as informações do usuário
      const token = authService.getToken();
      if (token) {
        const userInfo = await authService.getUserInfo();
        setUser(userInfo);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      authService.removeToken();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async () => {
    try {
      const loginUrl = await authService.getLoginUrl();
      window.location.href = loginUrl;
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      authService.removeToken();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
