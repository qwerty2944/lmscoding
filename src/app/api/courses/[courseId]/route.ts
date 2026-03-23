import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const course = db.courses.find((c) => c.id === courseId);
  if (!course) {
    return NextResponse.json({ message: '강좌를 찾을 수 없습니다' }, { status: 404 });
  }

  const instructor = db.users.find((u) => u.id === course.instructorId);
  const modules = db.modules
    .filter((m) => m.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((m) => ({
      ...m,
      lessons: db.lessons
        .filter((l) => l.moduleId === m.id)
        .sort((a, b) => a.order - b.order),
    }));

  return NextResponse.json({
    data: { ...course, instructor, modules },
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const courseIdx = db.courses.findIndex((c) => c.id === courseId);
  if (courseIdx === -1) {
    return NextResponse.json({ message: '강좌를 찾을 수 없습니다' }, { status: 404 });
  }

  const body = await request.json();
  db.courses[courseIdx] = {
    ...db.courses[courseIdx],
    ...body,
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json({ data: db.courses[courseIdx] });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const idx = db.courses.findIndex((c) => c.id === courseId);
  if (idx === -1) {
    return NextResponse.json({ message: '강좌를 찾을 수 없습니다' }, { status: 404 });
  }

  db.courses.splice(idx, 1);
  return NextResponse.json({ data: { success: true } });
}
