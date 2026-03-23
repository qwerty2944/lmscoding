'use client';

import { useMutation } from '@tanstack/react-query';
import { quizService } from '@/services';
import { useToast } from '@/components/ui/toast';

export function useSubmitQuiz() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ quizId, data }: { quizId: string; data: { answers: Record<string, string[]>; startedAt: string } }) =>
      quizService.submit(quizId, data),
    onSuccess: (response) => {
      if (response.data.passed) {
        toast('축하합니다! 퀴즈를 통과했습니다!', 'success');
      } else {
        toast('아쉽게도 통과하지 못했습니다. 다시 도전해보세요.', 'warning');
      }
    },
    onError: (error: Error) => {
      toast(error.message, 'error');
    },
  });
}
