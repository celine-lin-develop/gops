import { Bank, banks } from '@/lib/data';

const TELLER_BASE_URL = 'https://api.teller.io';
const API_KEY = process.env.TELLER_API_KEY;

interface TellerAccount {
  id: string;
  name: string;
  // other fields
}

const normalizeAccount = (account: TellerAccount): Bank => {
  const { id, name } = account;
  let score: number;
  let label: string;

  if (name.includes('BNP')) {
    score = 83;
    label = 'Durable';
  } else if (name.includes('Societe') || name.includes('Société')) {
    score = 58;
    label = 'Intermédiaire';
  } else if (name.includes('Credit') || name.includes('Crédit')) {
    score = 36;
    label = 'Non aligné';
  } else {
    score = 50;
    label = 'Intermédiaire';
  }

  const color = label === 'Durable' ? 'green' : label === 'Intermédiaire' ? 'yellow' : 'red';

  // Find corresponding mock bank for additional data
  const mockBank = banks.find(b => name.includes(b.name.split(' ')[0]));

  return {
    id,
    name,
    score,
    label,
    color,
    lastUpdated: mockBank?.lastUpdated || '2024-01-01',
    methodologySummary: mockBank?.methodologySummary || '',
    criteriaBreakdown: mockBank?.criteriaBreakdown || {
      'Climate Policy': 50,
      'Transparency': 50,
      'Fossil Exposure': 50,
      'Sustainable Finance': 50,
    },
    sources: mockBank?.sources || [],
  };
};

export const getTellerCards = async (): Promise<Bank[]> => {
  if (!API_KEY) {
    throw new Error('TELLER_API_KEY not set');
  }

  const response = await fetch(`${TELLER_BASE_URL}/accounts`, {
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch from Teller API');
  }

  const accounts: TellerAccount[] = await response.json();
  return accounts.map(normalizeAccount);
};