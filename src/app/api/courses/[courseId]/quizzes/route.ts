import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { Quiz, Question } from '@/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const quizzes = db.quizzes
    .filter((q) => q.courseId === courseId)
    .map((q) => ({
      ...q,
      questions: db.questions.filter((question) => question.quizId === q.id),
    }));

  return NextResponse.json({ data: quizzes });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const body = await request.json();
  const now = new Date().toISOString();

  const questions: Question[] = (body.questions || []).map((q: Partial<Question>, i: number) => ({
    id: `q-${generateId()}`,
    quizId: '',
    type: q.type || 'multiple-choice',
    text: q.text || '',
    explanation: q.explanation || '',
    options: (q.options || []).map((o: { text: string; isCorrect: boolean }) => ({
      id: `o-${generateId()}`,
      text: o.text,
      isCorrect: o.isCorrect,
    })),
    points: q.points || 10,
    order: i + 1,
  }));

  const totalPoints = questions.reduce((sum, q) => sum + q.points, 0);

  const newQuiz: Quiz = {
    id: `quiz-${generateId()}`,
    courseId,
    title: body.title || '새 퀴즈',
    description: body.description || '',
    timeLimit: body.timeLimit || 0,
    passingScore: body.passingScore || 70,
    questions: [],
    totalPoints,
    createdAt: now,
    updatedAt: now,
  };

  questions.forEach((q) => (q.quizId = newQuiz.id));
  newQuiz.questions = questions;

  db.quizzes.push(newQuiz);
  db.questions.push(...questions);

  return NextResponse.json({ data: newQuiz }, { status: 201 });
}
