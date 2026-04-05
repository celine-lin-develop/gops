import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getCards } from '@/lib/services/cards';
import { getRecommendedCard } from '@/lib/services/scoring';
import { methodology } from '@/lib/data/methodology';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const banks = await getCards();
  const recommended = getRecommendedCard(banks);
  const monthlyImpactKg = 2.4;
  const sourcesByBank = banks.reduce((acc, bank) => {
    acc[bank.id] = bank.sources;
    return acc;
  }, {} as Record<string, any[]>);

  return NextResponse.json({ banks, recommended, monthlyImpactKg, methodology, sourcesByBank });
}

export async function POST() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const banks = await getCards();
  const recommended = getRecommendedCard(banks);
  return NextResponse.json({ recommended });
}