'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { courseService, type CourseFilters } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { useToast } from '@/components/ui/toast';
import type { Course, Quiz } from '@/types';

export function useCourses(filters?: CourseFilters) {
  return useQuery({
    queryKey: queryKeys.courses.list(filters as Record<string, unknown>),
    queryFn: () => courseService.list(filters),
  });
}

export function useCourse(courseId: string) {
  return useQuery({
    queryKey: queryKeys.courses.detail(courseId),
    queryFn: () => courseService.getById(courseId),
    enabled: !!courseId,
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: Partial<Course>) => courseService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
      toast('강좌가 생성되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}

export function useUpdateCourse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Course> }) =>
      courseService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
      toast('강좌가 수정되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}

export function useDeleteCourse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => courseService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
      toast('강좌가 삭제되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}

export function useEnrollCourse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (courseId: string) => courseService.enroll(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.progress.all });
      toast('수강신청이 완료되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}

export function useCourseModules(courseId: string) {
  return useQuery({
    queryKey: queryKeys.courses.modules(courseId),
    queryFn: () => courseService.getModules(courseId),
    enabled: !!courseId,
  });
}

export function useAddModuleOrLesson(courseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Record<string, unknown>) => courseService.addModuleOrLesson(courseId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.modules(courseId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.detail(courseId) });
    },
  });
}

export function useReorderModules(courseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Record<string, unknown>) => courseService.reorder(courseId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.modules(courseId) });
    },
  });
}

export function useCourseQuizzes(courseId: string) {
  return useQuery({
    queryKey: queryKeys.quizzes.byCourse(courseId),
    queryFn: () => courseService.getQuizzes(courseId),
    enabled: !!courseId,
  });
}

export function useCreateQuiz(courseId: string) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: Partial<Quiz>) => courseService.createQuiz(courseId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.quizzes.byCourse(courseId) });
      toast('퀴즈가 생성되었습니다', 'success');
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}
