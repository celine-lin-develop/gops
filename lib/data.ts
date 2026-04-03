export interface Bank {
  name: string;
  score: number;
  label: string;
}

export const banks: Bank[] = [
  { name: 'BNP Paribas', score: 83, label: 'Durable' },
  { name: 'Société Générale', score: 58, label: 'Intermédiaire' },
  { name: 'Crédit Agricole', score: 36, label: 'Non aligné' },
];

export const getRecommendedBank = (): Bank => {
  return banks.reduce((prev, current) => (prev.score > current.score) ? prev : current);
};

export const user = {
  email: process.env.API_USER_EMAIL || 'selma@gops.local',
  password: process.env.API_USER_PASSWORD || 'GOPS@2026',
  name: 'Selma',
};