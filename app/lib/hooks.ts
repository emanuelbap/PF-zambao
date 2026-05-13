'use client';

import { useUser } from '@auth0/nextjs-auth0/client';
import { useMockAuth } from './mock-auth';

const useRealAuth = typeof window !== 'undefined' 
  ? process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID && 
    !process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID?.includes('SUBSTITUA')
  : false;

interface AuthUser {
  sub?: string;
  email?: string;
  name?: string;
  picture?: string;
  email_verified?: boolean;
  'https://courses-api/roles'?: string[];
}

export const useAuth = () => {
  let realAuth, mockAuth;
  
  try {
    realAuth = useUser();
  } catch (e) {
    realAuth = { user: null, error: null, isLoading: false };
  }
  
  try {
    mockAuth = useMockAuth();
  } catch (e) {
    mockAuth = { user: null, isLoading: false, login: () => {}, logout: () => {} };
  }

  // Usar Auth0 real se configurado, caso contrário usar mock
  const { user: authUser, error, isLoading } = useRealAuth 
    ? realAuth 
    : { user: mockAuth?.user, error: undefined, isLoading: mockAuth?.isLoading };

  const user = authUser as AuthUser | null;

  const getRoles = (): string[] => {
    if (!user) return [];
    return user['https://courses-api/roles'] || [];
  };

  const isAdmin = (): boolean => {
    return getRoles().includes('admin');
  };

  const isUser = (): boolean => {
    return getRoles().includes('user') || isAdmin();
  };

  return {
    user,
    error,
    isLoading,
    getRoles,
    isAdmin,
    isUser,
  };
};
