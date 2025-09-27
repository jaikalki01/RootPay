import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, AuthState } from '@/types/auth';

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: 'merchant' | 'admin') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for development
const mockUsers = {
  'merchant@example.com': {
    id: '1',
    email: 'merchant@example.com',
    name: 'John Merchant',
    role: 'merchant' as const,
    merchantId: 'merch_123',
    createdAt: '2024-01-01T00:00:00Z'
  },
  'admin@example.com': {
    id: '2',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin' as const,
    createdAt: '2024-01-01T00:00:00Z'
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false
  });

  const login = async (email: string, password: string, role: 'merchant' | 'admin') => {
    // Mock authentication - in real app, this would call your API
    const mockUser = mockUsers[email as keyof typeof mockUsers];
    
    if (mockUser && mockUser.role === role) {
      setAuthState({
        user: mockUser,
        isAuthenticated: true
      });
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setAuthState({
      user: null,
      isAuthenticated: false
    });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}