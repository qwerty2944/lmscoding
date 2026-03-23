'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { useToast } from '@/components/ui/toast';
import type { User } from '@/types';

export function useUsers(filters?: { role?: string; search?: string; page?: number; pageSize?: number }) {
  return useQuery({
    queryKey: queryKeys.users.list(filters as Record<string, unknown>),
    queryFn: () => userService.list(filters),
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: Partial<User>) => userService.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      toast('사용자 정보가 수정되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (userId: string) => userService.delete(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      toast('사용자가 삭제되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}
