import { apiClient } from './api-client';
import type { ApiResponse, AuthResponse, LoginRequest, RegisterRequest, User } from '@/types';

export const authService = {
  login: (data: LoginRequest) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data),

  register: (data: RegisterRequest) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data),

  logout: () =>
    apiClient.post<ApiResponse<{ success: boolean }>>('/auth/logout'),

  getMe: () =>
    apiClient.get<ApiResponse<User>>('/auth/me'),
};
