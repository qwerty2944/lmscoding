import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { Certificate } from '@/types';

export async function GET(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;

  const { searchParams } = request.nextUrl;
  const userId = searchParams.get('userId');

  let certs = [...db.certificates];

  if (userId) {
    certs = certs.filter((c) => c.userId === userId);
  } else if (user && user.role === 'student') {
    certs = certs.filter((c) => c.userId === user.id);
  }

  // Attach course and user info
  const enriched = certs.map((c) => ({
    ...c,
    course: db.courses.find((course) => course.id === c.courseId),
    user: db.users.find((u) => u.id === c.userId),
  }));

  return NextResponse.json({ data: enriched });
}

export async function POST(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const body = await request.json();
  const { courseId } = body;

  // Check if already has certificate for this course
  const existing = db.certificates.find(
    (c) => c.userId === user.id && c.courseId === courseId
  );
  if (existing) {
    return NextResponse.json({ data: existing });
  }

  const now = new Date().toISOString();
  const certNum = `CL-${new Date().getFullYear()}-${String(db.certificates.length + 1).padStart(5, '0')}`;

  const cert: Certificate = {
    id: `cert-${generateId()}`,
    userId: user.id,
    courseId,
    issueDate: now,
    certificateNumber: certNum,
    completionDate: now,
  };

  db.certificates.push(cert);
  return NextResponse.json({ data: cert }, { status: 201 });
}
