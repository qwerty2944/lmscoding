import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';

export async function GET(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: '권한이 없습니다' }, { status: 403 });
  }

  const { searchParams } = request.nextUrl;
  const role = searchParams.get('role');
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');

  let users = [...db.users];

  if (role && role !== 'all') users = users.filter((u) => u.role === role);
  if (search) {
    const q = search.toLowerCase();
    users = users.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }

  const total = users.length;
  const start = (page - 1) * pageSize;
  const paged = users.slice(start, start + pageSize);

  return NextResponse.json({
    data: paged,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}

export async function PUT(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: '권한이 없습니다' }, { status: 403 });
  }

  const body = await request.json();
  const idx = db.users.findIndex((u) => u.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ message: '사용자를 찾을 수 없습니다' }, { status: 404 });
  }

  db.users[idx] = { ...db.users[idx], ...body, updatedAt: new Date().toISOString() };
  return NextResponse.json({ data: db.users[idx] });
}

export async function DELETE(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const user = token ? db.getUserByToken(token) : null;
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: '권한이 없습니다' }, { status: 403 });
  }

  const { searchParams } = request.nextUrl;
  const userId = searchParams.get('userId');
  if (!userId) {
    return NextResponse.json({ message: 'userId가 필요합니다' }, { status: 400 });
  }

  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) {
    return NextResponse.json({ message: '사용자를 찾을 수 없습니다' }, { status: 404 });
  }

  db.users.splice(idx, 1);
  return NextResponse.json({ data: { success: true } });
}
