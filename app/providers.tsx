'use client';

import { UserProvider } from '@auth0/nextjs-auth0/client';
import { MockAuthProvider } from './lib/mock-auth';

const useRealAuth = process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID && 
  !process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID?.includes('SUBSTITUA');

export function Providers({ children }: { children: React.ReactNode }) {
  if (useRealAuth) {
    return <UserProvider>{children}</UserProvider>;
  }
  
  return <MockAuthProvider>{children}</MockAuthProvider>;
}
