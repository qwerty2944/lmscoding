import { NextResponse } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';
import type { User } from '@/types';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password, name, role } = body;

  // Check if email already exists
  const exists = db.users.find((u) => u.email === email);
  if (exists) {
    return NextResponse.json(
      { message: '이미 사용 중인 이메일입니다' },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  const newUser: User = {
    id: `user-${generateId()}`,
    email,
    name,
    role: role || 'student',
    createdAt: now,
    updatedAt: now,
  };

  db.users.push(newUser);

  const token = `token-${generateId()}`;
  db.sessions.set(token, newUser.id);

  return NextResponse.json({
    data: { user: newUser, token },
  });
}
