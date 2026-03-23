'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { authService } from '@/services';
import { useToast } from '@/components/ui/toast';
import type { LoginRequest, RegisterRequest } from '@/types';

export function useLogin() {
  const { setAuth } = useAuthStore();
  const router = useRouter();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      const { user, token } = response.data;
      setAuth(user, token);
      toast(`${user.name}님, 환영합니다!`, 'success');

      // Route based on role
      switch (user.role) {
        case 'student':
          router.push('/ko/dashboard');
          break;
        case 'instructor':
          router.push('/ko/instructor/dashboard');
          break;
        case 'admin':
          router.push('/ko/admin/dashboard');
          break;
      }
    },
    onError: (error: Error) => {
      toast(error.message || '로그인에 실패했습니다', 'error');
    },
  });
}

export function useRegister() {
  const { setAuth } = useAuthStore();
  const router = useRouter();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      const { user, token } = response.data;
      setAuth(user, token);
      toast('회원가입이 완료되었습니다', 'success');
      router.push('/ko/dashboard');
    },
    onError: (error: Error) => {
      toast(error.message || '회원가입에 실패했습니다', 'error');
    },
  });
}

export function useLogout() {
  const { clearAuth } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      clearAuth();
      router.push('/ko/login');
    },
  });
}
