import { apiClient } from './api-client';
import type { ApiResponse, QuizAttempt } from '@/types';

export const quizService = {
  submit: (quizId: string, data: { answers: Record<string, string[]>; startedAt: string }) =>
    apiClient.post<ApiResponse<QuizAttempt>>(`/quizzes/${quizId}/submit`, data),
};
