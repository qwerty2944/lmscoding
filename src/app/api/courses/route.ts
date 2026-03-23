import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { Course } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get('category');
  const level = searchParams.get('level');
  const status = searchParams.get('status');
  const search = searchParams.get('search');
  const instructorId = searchParams.get('instructorId');
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');

  let courses = [...db.courses];

  // Attach instructor info
  courses = courses.map((c) => ({
    ...c,
    instructor: db.users.find((u) => u.id === c.instructorId),
  }));

  if (category && category !== 'all') courses = courses.filter((c) => c.category === category);
  if (level && level !== 'all') courses = courses.filter((c) => c.level === level);
  if (status && status !== 'all') courses = courses.filter((c) => c.status === status);
  if (instructorId) courses = courses.filter((c) => c.instructorId === instructorId);
  if (search) {
    const q = search.toLowerCase();
    courses = courses.filter(
      (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  }

  const total = courses.length;
  const start = (page - 1) * pageSize;
  const paged = courses.slice(start, start + pageSize);

  return NextResponse.json({
    data: paged,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}

export async function POST(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user || (user.role !== 'instructor' && user.role !== 'admin')) {
    return NextResponse.json({ message: '권한이 없습니다' }, { status: 403 });
  }

  const body = await request.json();
  const now = new Date().toISOString();
  const newCourse: Course = {
    id: `course-${generateId()}`,
    title: body.title,
    description: body.description || '',
    shortDescription: body.shortDescription || '',
    thumbnail: body.thumbnail || '',
    instructorId: user.id,
    category: body.category || 'other',
    level: body.level || 'beginner',
    status: 'draft',
    price: body.price || 0,
    duration: 0,
    totalLessons: 0,
    enrolledCount: 0,
    rating: 0,
    tags: body.tags || [],
    createdAt: now,
    updatedAt: now,
  };

  db.courses.push(newCourse);
  return NextResponse.json({ data: newCourse }, { status: 201 });
}
