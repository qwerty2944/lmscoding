'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { announcementService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { useToast } from '@/components/ui/toast';
import type { Announcement } from '@/types';

export function useAnnouncements(courseId?: string) {
  return useQuery({
    queryKey: queryKeys.announcements.list({ courseId }),
    queryFn: () => announcementService.list(courseId),
  });
}

export function useCreateAnnouncement() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: Partial<Announcement>) => announcementService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.announcements.all });
      toast('공지사항이 등록되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}
