import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { LessonProgress } from '@/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) {
  const { lessonId } = await params;
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const lesson = db.lessons.find((l) => l.id === lessonId);
  if (!lesson) {
    return NextResponse.json({ message: '레슨을 찾을 수 없습니다' }, { status: 404 });
  }

  const body = await request.json();
  const now = new Date().toISOString();

  const existingIdx = db.lessonProgress.findIndex(
    (lp) => lp.userId === user.id && lp.lessonId === lessonId
  );

  if (existingIdx !== -1) {
    db.lessonProgress[existingIdx] = {
      ...db.lessonProgress[existingIdx],
      completed: body.completed ?? db.lessonProgress[existingIdx].completed,
      watchedSeconds: body.watchedSeconds ?? db.lessonProgress[existingIdx].watchedSeconds,
      completedAt: body.completed ? now : db.lessonProgress[existingIdx].completedAt,
      updatedAt: now,
    };

    // Update enrollment progress
    if (body.completed) {
      updateCourseProgress(user.id, lesson.courseId);
    }

    return NextResponse.json({ data: db.lessonProgress[existingIdx] });
  }

  const newProgress: LessonProgress = {
    id: `lp-${generateId()}`,
    userId: user.id,
    courseId: lesson.courseId,
    lessonId,
    completed: body.completed || false,
    watchedSeconds: body.watchedSeconds || 0,
    totalSeconds: lesson.duration * 60,
    completedAt: body.completed ? now : undefined,
    updatedAt: now,
  };

  db.lessonProgress.push(newProgress);

  if (body.completed) {
    updateCourseProgress(user.id, lesson.courseId);
  }

  return NextResponse.json({ data: newProgress }, { status: 201 });
}

function updateCourseProgress(userId: string, courseId: string) {
  const enrollmentIdx = db.enrollments.findIndex(
    (e) => e.userId === userId && e.courseId === courseId
  );
  if (enrollmentIdx === -1) return;

  const completedCount = db.lessonProgress.filter(
    (lp) => lp.userId === userId && lp.courseId === courseId && lp.completed
  ).length;

  const totalLessons = db.lessons.filter((l) => l.courseId === courseId).length;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  db.enrollments[enrollmentIdx].progress = {
    ...db.enrollments[enrollmentIdx].progress,
    completedLessons: completedCount,
    totalLessons,
    progressPercent: percent,
    lastAccessedAt: new Date().toISOString(),
    completedAt: percent === 100 ? new Date().toISOString() : undefined,
  };
}
