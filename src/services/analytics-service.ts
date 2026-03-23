import { apiClient } from './api-client';
import type { ApiResponse, PlatformAnalytics, CourseAnalytics } from '@/types';

export const analyticsService = {
  getPlatform: () =>
    apiClient.get<ApiResponse<PlatformAnalytics>>('/analytics?type=platform'),

  getCourse: (courseId: string) =>
    apiClient.get<ApiResponse<CourseAnalytics>>(`/analytics?type=course&courseId=${courseId}`),
};
