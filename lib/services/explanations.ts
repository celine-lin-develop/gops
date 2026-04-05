import { Bank } from '@/lib/data';

export const generateExplanation = (bank: Bank): string => {
  return `Le score de ${bank.name} (${bank.score}/100) est basé sur des sources publiques vérifiables, incluant des rapports officiels et des analyses indépendantes.`;
};