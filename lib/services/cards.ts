import { Bank, banks } from '@/lib/data';
import { getTellerCards } from '@/lib/providers/teller';

export const getCards = async (): Promise<Bank[]> => {
  try {
    return await getTellerCards();
  } catch {
    return banks;
  }
};