'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services';
import { queryKeys } from '@/lib/query-keys';

export function usePlatformAnalytics() {
  return useQuery({
    queryKey: queryKeys.analytics.platform,
    queryFn: () => analyticsService.getPlatform(),
  });
}

export function useCourseAnalytics(courseId: string) {
  return useQuery({
    queryKey: queryKeys.analytics.course(courseId),
    queryFn: () => analyticsService.getCourse(courseId),
    enabled: !!courseId,
  });
}
