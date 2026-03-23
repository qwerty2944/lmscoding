import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { Enrollment } from '@/types';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const course = db.courses.find((c) => c.id === courseId);
  if (!course) {
    return NextResponse.json({ message: '강좌를 찾을 수 없습니다' }, { status: 404 });
  }

  const alreadyEnrolled = db.enrollments.find(
    (e) => e.userId === user.id && e.courseId === courseId
  );
  if (alreadyEnrolled) {
    return NextResponse.json({ message: '이미 수강 중입니다' }, { status: 409 });
  }

  const totalLessons = db.lessons.filter((l) => l.courseId === courseId).length;
  const now = new Date().toISOString();

  const enrollment: Enrollment = {
    id: `enroll-${generateId()}`,
    userId: user.id,
    courseId,
    enrolledAt: now,
    progress: {
      courseId,
      userId: user.id,
      enrolledAt: now,
      completedLessons: 0,
      totalLessons,
      progressPercent: 0,
      lastAccessedAt: now,
    },
  };

  db.enrollments.push(enrollment);

  // Update course enrolled count
  const courseIdx = db.courses.findIndex((c) => c.id === courseId);
  if (courseIdx !== -1) db.courses[courseIdx].enrolledCount += 1;

  return NextResponse.json({ data: enrollment }, { status: 201 });
}
