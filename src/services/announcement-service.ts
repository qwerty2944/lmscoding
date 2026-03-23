import { apiClient } from './api-client';
import type { ApiResponse, Announcement } from '@/types';

export const announcementService = {
  list: (courseId?: string) => {
    const params = courseId ? `?courseId=${courseId}` : '';
    return apiClient.get<ApiResponse<Announcement[]>>(`/announcements${params}`);
  },

  create: (data: Partial<Announcement>) =>
    apiClient.post<ApiResponse<Announcement>>('/announcements', data),
};
