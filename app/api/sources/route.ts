import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { banks, independentSources } from '@/lib/data';
import { methodology } from '@/lib/data/methodology';

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const bankSourceRegistry = banks.map(bank => ({
    id: bank.id,
    name: bank.name,
    sources: bank.sources,
    lastUpdated: bank.lastUpdated,
  }));

  return NextResponse.json({ bankSourceRegistry, independentSources, methodology });
}