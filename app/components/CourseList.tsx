'use client';

import React from 'react';
import { Course, coursesAPI } from '@/app/lib/api';

interface CourseListProps {
  courses: Course[];
  isAdmin: boolean;
  isLoading?: boolean;
  onDelete: () => void;
}

export const CourseList: React.FC<CourseListProps> = ({ 
  courses, 
  isAdmin, 
  isLoading = false,
  onDelete 
}) => {
  const [deleting, setDeleting] = React.useState<string | null>(null);
  const [deleteError, setDeleteError] = React.useState<string | null>(null);

  const handleDelete = async (id: string): Promise<void> => {
    const courseName = courses.find(c => c.id === id)?.course_name;
    
    if (!window.confirm(`Tem certeza que deseja deletar o curso "${courseName}"?`)) {
      return;
    }

    setDeleting(id);
    setDeleteError(null);

    try {
      await coursesAPI.delete(id);
      setDeleteError(null);
      onDelete();
      setTimeout(() => setDeleteError(null), 3000);
    } catch (err: any) {
      const errorMessage = err?.response?.data?.detail || 'Erro ao deletar curso';
      setDeleteError(errorMessage);
      setTimeout(() => setDeleteError(null), 5000);
    } finally {
      setDeleting(null);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white p-12 rounded-lg shadow-md text-center">
        <div className="text-gray-600">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
          <p className="mt-2">Carregando cursos...</p>
        </div>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg shadow-md text-center">
        <p className="text-gray-600 text-lg">📭 Nenhum curso disponível</p>
        {isAdmin && (
          <p className="text-gray-500 text-sm mt-2">Crie seu primeiro curso acima</p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {deleteError && (
        <div className="p-4 bg-red-50 text-red-700 border-b border-red-200 flex items-start">
          <span className="mr-2">⚠️</span>
          <span>{deleteError}</span>
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Código</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Curso</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Instrutor</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Admin</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Cadastrado em</th>
              {isAdmin && <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Ação</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {courses.map((course: Course) => {
              const createdDate = new Date(course.created_at).toLocaleDateString('pt-BR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
              });
              
              return (
                <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{course.course_code}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{course.course_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{course.instructor_name}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                      course.status === 'DISPONIVEL' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {course.status === 'DISPONIVEL' ? '✓' : '✕'}
                      {course.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{course.admin_email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{createdDate}</td>
                  {isAdmin && (
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => handleDelete(course.id)}
                        disabled={deleting === course.id}
                        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                        title="Deletar curso"
                      >
                        {deleting === course.id ? '⏳' : '🗑️'}
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          📊 Total de cursos: <span className="font-bold text-gray-900">{courses.length}</span>
        </p>
      </div>
    </div>
  );
};
