import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';

export async function GET(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const enrollments = db.enrollments
    .filter((e) => e.userId === user.id)
    .map((e) => ({
      ...e,
      course: db.courses.find((c) => c.id === e.courseId),
    }));

  return NextResponse.json({ data: enrollments });
}
