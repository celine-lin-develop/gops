import { Bank } from '@/lib/data';

export const getRecommendedCard = (cards: Bank[]): Bank => {
  return cards.reduce((prev, current) => (prev.score > current.score) ? prev : current);
};