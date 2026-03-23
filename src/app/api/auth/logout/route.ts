import { NextResponse } from 'next/server';
import { db } from '@/mocks/db';

export async function POST(request: Request) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (token) {
    db.sessions.delete(token);
  }

  return NextResponse.json({ data: { success: true } });
}
