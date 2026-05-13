'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface MockUser {
  sub: string;
  email: string;
  name: string;
  picture?: string;
  'https://courses-api/roles'?: string[];
}

interface AuthContextType {
  user: MockUser | null;
  isLoading: boolean;
  login: (email: string, role: 'admin' | 'user') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function MockAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simular carregamento do usuário do localStorage
  useEffect(() => {
    const stored = localStorage.getItem('mockAuthUser');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, role: 'admin' | 'user') => {
    const newUser: MockUser = {
      sub: Math.random().toString(36).substring(7),
      email,
      name: email.split('@')[0],
      picture: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=random`,
      'https://courses-api/roles': [role],
    };
    setUser(newUser);
    localStorage.setItem('mockAuthUser', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mockAuthUser');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useMockAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useMockAuth deve ser usado dentro de MockAuthProvider');
  }
  return context;
}
