'use client';

import { useMockAuth } from '@/app/lib/mock-auth';

interface HeaderProps {
  userName: string;
  isAdmin: boolean;
}

const useRealAuth = process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID && 
  !process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID?.includes('SUBSTITUA');

export function Header({ userName, isAdmin }: HeaderProps) {
  const mockAuth = useMockAuth();

  const handleLogout = () => {
    if (!useRealAuth) {
      mockAuth.logout();
    } else {
      window.location.href = '/api/auth/logout';
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">📚</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Sistema de Cursos</h1>
              <p className="text-sm text-gray-600">Bem-vindo, {userName || 'Usuário'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isAdmin && (
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                👑 Admin
              </span>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
