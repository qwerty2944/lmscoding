import { apiClient } from './api-client';
import type { ApiResponse, Certificate } from '@/types';

export const certificateService = {
  list: (userId?: string) => {
    const params = userId ? `?userId=${userId}` : '';
    return apiClient.get<ApiResponse<Certificate[]>>(`/certificates${params}`);
  },

  create: (courseId: string) =>
    apiClient.post<ApiResponse<Certificate>>('/certificates', { courseId }),
};
