import { apiClient } from './api-client';
import type { ApiResponse, PaginatedResponse, Course, Module, Quiz, Enrollment } from '@/types';

export interface CourseFilters {
  category?: string;
  level?: string;
  status?: string;
  search?: string;
  instructorId?: string;
  page?: number;
  pageSize?: number;
}

export const courseService = {
  list: (filters?: CourseFilters) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') params.set(key, String(value));
      });
    }
    return apiClient.get<PaginatedResponse<Course>>(`/courses?${params.toString()}`);
  },

  getById: (id: string) =>
    apiClient.get<ApiResponse<Course & { modules: Module[] }>>(`/courses/${id}`),

  create: (data: Partial<Course>) =>
    apiClient.post<ApiResponse<Course>>('/courses', data),

  update: (id: string, data: Partial<Course>) =>
    apiClient.put<ApiResponse<Course>>(`/courses/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<{ success: boolean }>>(`/courses/${id}`),

  enroll: (courseId: string) =>
    apiClient.post<ApiResponse<Enrollment>>(`/courses/${courseId}/enroll`),

  getModules: (courseId: string) =>
    apiClient.get<ApiResponse<Module[]>>(`/courses/${courseId}/modules`),

  addModuleOrLesson: (courseId: string, data: Record<string, unknown>) =>
    apiClient.post<ApiResponse<Module>>(`/courses/${courseId}/modules`, data),

  reorder: (courseId: string, data: Record<string, unknown>) =>
    apiClient.put<ApiResponse<{ success: boolean }>>(`/courses/${courseId}/modules`, data),

  getQuizzes: (courseId: string) =>
    apiClient.get<ApiResponse<Quiz[]>>(`/courses/${courseId}/quizzes`),

  createQuiz: (courseId: string, data: Partial<Quiz>) =>
    apiClient.post<ApiResponse<Quiz>>(`/courses/${courseId}/quizzes`, data),
};
