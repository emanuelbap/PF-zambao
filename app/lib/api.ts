import axios, { AxiosInstance, AxiosError } from 'axios';

const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para tratar erros
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expirado
      if (typeof window !== 'undefined') {
        window.location.href = '/api/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

export const setAuthToken = (token: string): void => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export interface Course {
  id: string;
  course_code: string;
  course_name: string;
  instructor_name: string;
  admin_email: string;
  status: 'DISPONIVEL' | 'CANCELADO';
  created_at: string;
}

export interface CourseCreate {
  course_code: string;
  course_name: string;
  instructor_name: string;
}

export const coursesAPI = {
  list: async () => {
    const response = await api.get<Course[]>('/courses');
    return response;
  },
  create: async (data: CourseCreate) => {
    const response = await api.post<Course>('/courses', data);
    return response;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/courses/${id}`);
    return response;
  },
};

export default api;
