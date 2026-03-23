import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { Announcement } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const courseId = searchParams.get('courseId');

  let announcements = db.announcements.filter((a) => a.isPublished);

  if (courseId) {
    announcements = announcements.filter(
      (a) => a.courseId === courseId || !a.courseId
    );
  }

  // Attach author info
  const enriched = announcements
    .map((a) => ({
      ...a,
      author: db.users.find((u) => u.id === a.authorId),
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return NextResponse.json({ data: enriched });
}

export async function POST(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user || (user.role !== 'instructor' && user.role !== 'admin')) {
    return NextResponse.json({ message: '권한이 없습니다' }, { status: 403 });
  }

  const body = await request.json();
  const now = new Date().toISOString();

  const announcement: Announcement = {
    id: `ann-${generateId()}`,
    title: body.title,
    content: body.content,
    authorId: user.id,
    priority: body.priority || 'normal',
    courseId: body.courseId,
    isPublished: body.isPublished ?? true,
    publishedAt: body.isPublished ? now : undefined,
    createdAt: now,
    updatedAt: now,
  };

  db.announcements.push(announcement);
  return NextResponse.json({ data: announcement }, { status: 201 });
}
