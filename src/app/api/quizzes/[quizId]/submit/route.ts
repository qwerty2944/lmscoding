import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { QuizAttempt } from '@/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ quizId: string }> }
) {
  const { quizId } = await params;
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const quiz = db.quizzes.find((q) => q.id === quizId);
  if (!quiz) {
    return NextResponse.json({ message: '퀴즈를 찾을 수 없습니다' }, { status: 404 });
  }

  const body = await request.json();
  const answers: Record<string, string[]> = body.answers || {};

  // Calculate score
  let score = 0;
  const questions = db.questions.filter((q) => q.quizId === quizId);
  for (const question of questions) {
    const userAnswer = answers[question.id] || [];
    const correctOptions = question.options.filter((o) => o.isCorrect).map((o) => o.id);

    const isCorrect =
      userAnswer.length === correctOptions.length &&
      userAnswer.every((a) => correctOptions.includes(a));

    if (isCorrect) score += question.points;
  }

  const percentage = quiz.totalPoints > 0 ? (score / quiz.totalPoints) * 100 : 0;
  const now = new Date().toISOString();

  const attempt: QuizAttempt = {
    id: `attempt-${generateId()}`,
    quizId,
    userId: user.id,
    answers,
    score,
    totalPoints: quiz.totalPoints,
    passed: percentage >= quiz.passingScore,
    startedAt: body.startedAt || now,
    completedAt: now,
  };

  db.quizAttempts.push(attempt);

  return NextResponse.json({ data: attempt }, { status: 201 });
}
