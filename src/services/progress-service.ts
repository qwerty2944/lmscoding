import { apiClient } from './api-client';
import type { ApiResponse, Enrollment, LessonProgress } from '@/types';

export const progressService = {
  getEnrollments: () =>
    apiClient.get<ApiResponse<Enrollment[]>>('/progress'),

  updateLessonProgress: (lessonId: string, data: { completed?: boolean; watchedSeconds?: number }) =>
    apiClient.post<ApiResponse<LessonProgress>>(`/progress/lessons/${lessonId}`, data),
};
