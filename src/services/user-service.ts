import { apiClient } from './api-client';
import type { PaginatedResponse, ApiResponse, User } from '@/types';

export const userService = {
  list: (filters?: { role?: string; search?: string; page?: number; pageSize?: number }) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') params.set(key, String(value));
      });
    }
    return apiClient.get<PaginatedResponse<User>>(`/users?${params.toString()}`);
  },

  update: (data: Partial<User>) =>
    apiClient.put<ApiResponse<User>>('/users', data),

  delete: (userId: string) =>
    apiClient.delete<ApiResponse<{ success: boolean }>>(`/users?userId=${userId}`),
};
