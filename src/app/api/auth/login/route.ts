import { NextResponse } from 'next/server';
import { db } from '@/mocks/db';
import { generateId } from '@/lib/utils';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  // Mock: any password works, just check email exists
  const user = db.users.find((u) => u.email === email);
  if (!user) {
    return NextResponse.json(
      { message: '이메일 또는 비밀번호가 올바르지 않습니다' },
      { status: 401 }
    );
  }

  const token = `token-${generateId()}`;
  db.sessions.set(token, user.id);

  return NextResponse.json({
    data: { user, token },
  });
}
