'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CourseForm } from './components/CourseForm';
import { CourseList } from './components/CourseList';
import { Header } from './components/Header';
import { MockLoginPage } from './components/MockLoginPage';
import { Course, coursesAPI } from './lib/api';
import { useAuth } from './lib/hooks';

export default function Home() {
  const auth = useAuth();
  const user = auth.user;
  const authLoading = auth.isLoading;

  const isAdmin = useMemo(() => {
    const value = auth.isAdmin as unknown;
    if (typeof value === 'function') return Boolean(value());
    return Boolean(value);
  }, [auth.isAdmin]);

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await coursesAPI.list();
      setCourses(Array.isArray(response.data) ? response.data : []);
    } catch (err: any) {
      setError(
        err?.response?.data?.detail ||
        err?.message ||
        'Erro ao carregar cursos. Verifique sua conexão.'
      );
      console.error('Erro ao buscar cursos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && user) {
      fetchCourses();
    }
  }, [authLoading, user, fetchCourses]);

  if (authLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
          <p className="mt-4 text-lg font-semibold text-gray-700">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    const useRealAuth = process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID && 
      !process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID?.includes('SUBSTITUA');

    // Se Auth0 está configurado, mostrar tela de login Auth0
    if (useRealAuth) {
      return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">📚</div>
            <h1 className="text-4xl font-bold mb-2 text-gray-900">Sistema de Cursos</h1>
            <p className="text-gray-600 mb-8 text-lg">Gerenciamento de cursos da universidade</p>
            <p className="mb-6 text-gray-600">Você precisa fazer login para continuar</p>
            <a
              href="/api/auth/login"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-colors"
            >
              🔐 Fazer Login com Auth0
            </a>
          </div>
        </div>
      );
    }

    // Caso contrário, mostrar tela de login mock
    return <MockLoginPage />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header 
        userName={user?.name || user?.email || 'Usuário'} 
        isAdmin={isAdmin} 
      />

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {error && !loading && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-start">
            <span className="mr-3 text-lg">⚠️</span>
            <div>
              <p className="font-semibold">Erro ao carregar dados</p>
              <p className="text-sm mt-1">{error}</p>
              <button
                onClick={fetchCourses}
                className="mt-2 text-sm underline hover:no-underline font-semibold"
              >
                Tentar novamente
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {isAdmin && (
            <div className="lg:col-span-1">
              {showForm ? (
                <CourseForm
                  onSuccess={() => {
                    setShowForm(false);
                    fetchCourses();
                  }}
                  onCancel={() => setShowForm(false)}
                />
              ) : (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2 text-lg"
                >
                  ➕ Novo Curso
                </button>
              )}
            </div>
          )}

          <div className={isAdmin ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                📋 Cursos
              </h2>
              <p className="text-gray-600 mt-1">
                {isAdmin
                  ? '👨‍💼 Você pode ver, criar e deletar cursos'
                  : '🔍 Cursos disponíveis (somente leitura)'}
              </p>
            </div>

            <CourseList
              courses={courses}
              isAdmin={isAdmin}
              isLoading={loading}
              onDelete={fetchCourses}
            />
          </div>
        </div>

        <div className="mt-12 text-center text-gray-600 text-sm">
          <p>© 2026 Sistema de Cursos - Universidade</p>
        </div>
      </div>
    </main>
  );
}