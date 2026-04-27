import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for initial development
const MOCK_USER: UserProfile = {
  id: 'current-user-id',
  name: 'Seu Nome',
  bio: 'Aventureiro e entusiasta de tecnologia.',
  age: 25,
  interests: ['Tech', 'Hiking', 'Coffee'],
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  status: 'available',
  gender: 'Masculino',
  sexualOrientation: 'Heterossexual',
  socialLinks: {
    instagram: '@aura_user',
    twitter: '@aura_app',
  },
  preferences: {
    ageRange: [18, 40],
    interests: ['Tech', 'Music', 'Sports'],
    preferredGenders: ['Feminino', 'Outro'],
    preferredOrientations: ['Heterossexual', 'Bissexual'],
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(MOCK_USER);
  const [loading, setLoading] = useState(false);

  const signIn = async () => {
    // In real app, call Firebase Google Sign In
    setUser(MOCK_USER);
  };

  const signOut = async () => {
    setUser(null);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, updateProfile }}>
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
