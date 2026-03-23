import { NextResponse } from 'next/server';
import { db } from '@/mocks/db';

export async function GET(request: Request) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return NextResponse.json({ message: '인증이 필요합니다' }, { status: 401 });
  }

  const user = db.getUserByToken(token);
  if (!user) {
    return NextResponse.json({ message: '유효하지 않은 토큰입니다' }, { status: 401 });
  }

  return NextResponse.json({ data: user });
}
