import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AdminUser {
  name: string;
  email: string;
  role: 'Superuser' | 'Editor' | 'Moderator';
  avatar?: string;
  cluster: string;
}

interface AdminAuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
}

const DEFAULT_ADMIN: AdminUser = {
  name: 'Charuka K.',
  email: 'charuka.k@msclubuwu.org',
  role: 'Superuser',
  cluster: 'Production Cluster [Passara Datacenter / Azure Southeast Asia]',
};

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('ms_club_admin_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_ADMIN;
      }
    }
    // Default logged in as demo for instant testing or preview
    return DEFAULT_ADMIN;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('ms_club_admin_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ms_club_admin_user');
    }
  }, [user]);

  const login = (email: string, pass: string) => {
    // Demo authentication check
    if (email && pass) {
      const newUser: AdminUser = {
        name: email.includes('charuka') ? 'Charuka K.' : 'Admin Officer',
        email,
        role: 'Superuser',
        cluster: 'Production Cluster [Passara Datacenter / Azure Southeast Asia]',
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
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
