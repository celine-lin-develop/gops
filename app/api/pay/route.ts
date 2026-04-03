import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getRecommendedBank } from '@/lib/data';

export async function POST() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const recommended = getRecommendedBank();
  const message = `Paiement effectué avec succès en utilisant la carte ${recommended.name} (Score: ${recommended.score})`;

  return NextResponse.json({ message });
}