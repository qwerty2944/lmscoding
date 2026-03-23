'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { certificateService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { useToast } from '@/components/ui/toast';

export function useCertificates(userId?: string) {
  return useQuery({
    queryKey: queryKeys.certificates.all,
    queryFn: () => certificateService.list(userId),
  });
}

export function useIssueCertificate() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (courseId: string) => certificateService.create(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.certificates.all });
      toast('수료증이 발급되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}
