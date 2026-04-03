import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { banks, getRecommendedBank } from '@/lib/data';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const recommended = getRecommendedBank();
  return NextResponse.json({ banks, recommended });
}

export async function POST() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const recommended = getRecommendedBank();
  return NextResponse.json({ recommended });
}