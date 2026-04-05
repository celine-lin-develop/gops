import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getCards } from '@/lib/services/cards';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const cards = await getCards();
  return NextResponse.json({ cards });
}