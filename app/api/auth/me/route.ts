import { NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';

export async function GET() {
  const user = getUser();
  if (user) {
    return NextResponse.json(user);
  } else {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
}