import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiLogin, apiGetMe } from '../services/api';

export interface AdminUser {
  id?: string;
  name: string;
  email: string;
  role: 'Superuser' | 'Editor' | 'Moderator';
  avatar?: string;
  cluster: string;
}

interface AdminAuthContextType {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('ms_club_admin_token'));
  const [user, setUser] = useState<AdminUser | null>(() => {
    const savedToken = localStorage.getItem('ms_club_admin_token');
    const savedUser = localStorage.getItem('ms_club_admin_user');
    if (savedToken && savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }
    return null;
  });

  // Keep localStorage aligned with state
  useEffect(() => {
    if (user && token) {
      localStorage.setItem('ms_club_admin_user', JSON.stringify(user));
      localStorage.setItem('ms_club_admin_token', token);
    } else {
      localStorage.removeItem('ms_club_admin_user');
      localStorage.removeItem('ms_club_admin_token');
    }
  }, [user, token]);

  // Verify stored token with backend
  useEffect(() => {
    if (token) {
      apiGetMe()
        .then((userData) => {
          if (userData) {
            setUser(userData);
          } else {
            logout();
          }
        })
        .catch(() => {
          // Token is invalid or expired
          logout();
        });
    } else {
      logout();
    }
  }, [token]);

  const login = async (email: string, pass: string): Promise<boolean> => {
    const cleanEmail = (email || '').trim();
    const cleanPass = (pass || '').trim();

    if (!cleanEmail || !cleanPass) {
      throw new Error('Please enter both username/email and password.');
    }

    // Authenticate strictly against MongoDB Atlas backend
    const response = await apiLogin(cleanEmail, cleanPass);
    if (response && response.token) {
      setToken(response.token);
      setUser(response.user);
      localStorage.setItem('ms_club_admin_token', response.token);
      localStorage.setItem('ms_club_admin_user', JSON.stringify(response.user));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ms_club_admin_token');
    localStorage.removeItem('ms_club_admin_user');
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
