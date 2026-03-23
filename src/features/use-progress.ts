'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { progressService } from '@/services';
import { queryKeys } from '@/lib/query-keys';

export function useEnrollments() {
  return useQuery({
    queryKey: queryKeys.progress.all,
    queryFn: () => progressService.getEnrollments(),
  });
}

export function useUpdateLessonProgress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ lessonId, data }: { lessonId: string; data: { completed?: boolean; watchedSeconds?: number } }) =>
      progressService.updateLessonProgress(lessonId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.progress.all });
    },
  });
}
