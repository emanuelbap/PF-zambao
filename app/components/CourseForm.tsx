'use client';

import React, { useState } from 'react';
import { coursesAPI, CourseCreate } from '@/app/lib/api';

interface CourseFormProps {
  onSuccess: () => void;
  onCancel?: () => void;
}

export const CourseForm: React.FC<CourseFormProps> = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState<CourseCreate>({
    course_code: '',
    course_name: '',
    instructor_name: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Validação básica
      if (!formData.course_code?.trim()) {
        throw new Error('Código do curso é obrigatório');
      }
      if (!formData.course_name?.trim()) {
        throw new Error('Nome do curso é obrigatório');
      }
      if (!formData.instructor_name?.trim()) {
        throw new Error('Nome do instrutor é obrigatório');
      }

      await coursesAPI.create(formData);
      setSuccess(true);
      
      setTimeout(() => {
        setFormData({
          course_code: '',
          course_name: '',
          instructor_name: '',
        });
        setSuccess(false);
        onSuccess();
      }, 1500);
    } catch (err: any) {
      const errorMessage = err?.response?.data?.detail || err?.message || 'Erro ao criar curso';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">📝 Novo Curso</h2>
      
      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md border border-red-200 flex items-start">
          <span className="mr-2">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-md border border-green-200 flex items-start">
          <span className="mr-2">✓</span>
          <span>Curso criado com sucesso!</span>
        </div>
      )}

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          Código do Curso
        </label>
        <input
          type="text"
          name="course_code"
          value={formData.course_code}
          onChange={handleChange}
          placeholder="Ex: CS101"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          Nome do Curso
        </label>
        <input
          type="text"
          name="course_name"
          value={formData.course_name}
          onChange={handleChange}
          placeholder="Ex: Introdução à Computação"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">
          Nome do Instrutor
        </label>
        <input
          type="text"
          name="instructor_name"
          value={formData.instructor_name}
          onChange={handleChange}
          placeholder="Ex: Dr. Silva"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-md transition-colors"
        >
          {loading ? '⏳ Criando...' : '✨ Criar Curso'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-md transition-colors"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};
