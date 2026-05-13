'use client';

import { useState } from 'react';
import { useMockAuth } from '@/app/lib/mock-auth';

export function MockLoginPage() {
  const { login } = useMockAuth();
  const [email, setEmail] = useState('admin@example.com');
  const [role, setRole] = useState<'admin' | 'user'>('admin');

  const handleLogin = () => {
    login(email, role);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-3xl font-bold text-gray-900">Sistema de Cursos</h1>
          <p className="text-gray-600 mt-2">Modo Demonstração</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="seu-email@example.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Papel</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={role === 'admin'}
                  onChange={(e) => setRole(e.target.value as 'admin' | 'user')}
                  className="mr-2"
                />
                <span>👑 Admin (Pode criar/deletar cursos)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="role"
                  value="user"
                  checked={role === 'user'}
                  onChange={(e) => setRole(e.target.value as 'admin' | 'user')}
                  className="mr-2"
                />
                <span>👤 Usuário (Apenas visualizar)</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors mt-6"
          >
            🔐 Entrar em Modo Demo
          </button>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-xs text-yellow-800">
            ⚠️ <strong>Modo Demonstração:</strong> Esta é uma autenticação fake para testar o app. 
            Configure credenciais Auth0 reais no arquivo <code>.env.local</code> para usar em produção.
          </p>
        </div>
      </div>
    </div>
  );
}
