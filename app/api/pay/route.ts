import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getCards } from '@/lib/services/cards';
import { getRecommendedCard } from '@/lib/services/scoring';

export async function POST() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const cards = await getCards();
  const recommended = getRecommendedCard(cards);
  const message = `Paiement effectué avec succès en utilisant la carte ${recommended.name} (Score: ${recommended.score})`;

  return NextResponse.json({ message });
}