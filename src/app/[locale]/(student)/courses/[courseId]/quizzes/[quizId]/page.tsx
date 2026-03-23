'use client';

import { use, useState, useEffect, useCallback } from 'react';
import { useCourseQuizzes } from '@/features/use-courses';
import { useSubmitQuiz } from '@/features/use-quiz';
import { useQuizStore } from '@/stores/quiz-store';
import {
  Card, CardContent, CardHeader, CardTitle, Button, Badge, PageSpinner, Progress,
} from '@/components/ui';
import { Clock, CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { QuizAttempt, Question } from '@/types';

export default function QuizPage({ params }: { params: Promise<{ courseId: string; quizId: string }> }) {
  const { courseId, quizId } = use(params);
  const { data, isLoading } = useCourseQuizzes(courseId);
  const submitQuiz = useSubmitQuiz();
  const store = useQuizStore();
  const [result, setResult] = useState<QuizAttempt | null>(null);

  const quiz = data?.data?.find((q) => q.id === quizId);
  const questions = quiz?.questions || [];
  const currentQuestion = questions[store.currentQuestionIndex];

  // Timer
  useEffect(() => {
    if (!store.isStarted || store.isSubmitted || store.timeRemaining === null) return;
    const interval = setInterval(() => {
      store.setTimeRemaining(Math.max(0, (store.timeRemaining || 0) - 1));
      if ((store.timeRemaining || 0) <= 1) {
        handleSubmit();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [store.isStarted, store.isSubmitted, store.timeRemaining]);

  const handleStart = () => {
    store.startQuiz(quiz?.timeLimit || 0);
  };

  const handleSelectOption = (questionId: string, optionId: string, isMultiSelect: boolean) => {
    const current = store.answers[questionId] || [];
    if (isMultiSelect) {
      const updated = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      store.setAnswer(questionId, updated);
    } else {
      store.setAnswer(questionId, [optionId]);
    }
  };

  const handleSubmit = useCallback(() => {
    store.submitQuiz();
    submitQuiz.mutate(
      { quizId, data: { answers: store.answers, startedAt: new Date().toISOString() } },
      { onSuccess: (response) => setResult(response.data) }
    );
  }, [store.answers, quizId]);

  const handleRetry = () => {
    setResult(null);
    store.reset();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (isLoading) return <PageSpinner />;
  if (!quiz) return <div>퀴즈를 찾을 수 없습니다</div>;

  // Result view
  if (result) {
    const percentage = Math.round((result.score / result.totalPoints) * 100);
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            {result.passed ? (
              <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            ) : (
              <XCircle className="mx-auto h-16 w-16 text-red-500" />
            )}
            <h2 className="mt-4 text-2xl font-bold">
              {result.passed ? '축하합니다! 합격!' : '아쉽습니다. 불합격'}
            </h2>
            <p className="mt-2 text-4xl font-bold text-primary">{percentage}%</p>
            <p className="mt-1 text-muted-foreground">
              {result.score}/{result.totalPoints}점 (합격 기준: {quiz.passingScore}%)
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button variant="outline" onClick={handleRetry}>
                <RotateCcw className="h-4 w-4" /> 다시 풀기
              </Button>
              <Button onClick={() => window.history.back()}>강좌로 돌아가기</Button>
            </div>
          </CardContent>
        </Card>

        {/* Answer review */}
        <Card>
          <CardHeader>
            <CardTitle>문제 해설</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {questions.map((q, idx) => {
              const userAnswer = result.answers[q.id] || [];
              const correctOptions = q.options.filter((o) => o.isCorrect);
              const isCorrect = userAnswer.length === correctOptions.length && userAnswer.every((a) => correctOptions.some((c) => c.id === a));

              return (
                <div key={q.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                    )}
                    <div>
                      <p className="font-medium">Q{idx + 1}. {q.text}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Pre-start view
  if (!store.isStarted) {
    return (
      <div className="mx-auto max-w-md">
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold">{quiz.title}</h2>
            <p className="mt-2 text-muted-foreground">{quiz.description}</p>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>문제 수: {questions.length}개</p>
              <p>합격 기준: {quiz.passingScore}%</p>
              <p>제한 시간: {quiz.timeLimit > 0 ? `${quiz.timeLimit}분` : '제한 없음'}</p>
            </div>
            <Button className="mt-6 w-full" onClick={handleStart}>
              퀴즈 시작
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Quiz in progress
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Progress bar */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {store.currentQuestionIndex + 1} / {questions.length}
        </span>
        {store.timeRemaining !== null && (
          <span className="flex items-center gap-1 text-sm font-medium">
            <Clock className="h-4 w-4" />
            {formatTime(store.timeRemaining)}
          </span>
        )}
      </div>
      <Progress value={((store.currentQuestionIndex + 1) / questions.length) * 100} />

      {/* Question */}
      {currentQuestion && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold">
              Q{store.currentQuestionIndex + 1}. {currentQuestion.text}
            </h3>
            <div className="mt-4 space-y-2">
              {currentQuestion.options.map((option) => {
                const isSelected = (store.answers[currentQuestion.id] || []).includes(option.id);
                const isMulti = currentQuestion.type === 'multiple-select';
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(currentQuestion.id, option.id, isMulti)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors',
                      isSelected
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:bg-muted'
                    )}
                  >
                    <div className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                      isSelected ? 'border-primary bg-primary text-white' : 'border-border'
                    )}>
                      {isSelected && <CheckCircle className="h-3 w-3" />}
                    </div>
                    {option.text}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={store.currentQuestionIndex === 0}
          onClick={() => store.setCurrentQuestion(store.currentQuestionIndex - 1)}
        >
          이전
        </Button>

        {store.currentQuestionIndex < questions.length - 1 ? (
          <Button onClick={() => store.setCurrentQuestion(store.currentQuestionIndex + 1)}>
            다음 <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} isLoading={submitQuiz.isPending}>
            제출
          </Button>
        )}
      </div>
    </div>
  );
}
