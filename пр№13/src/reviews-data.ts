import type { Review } from './types/review.js';

export const REVIEWS: readonly Review[] = [
  { id: 'r1', gameId: 'g1', author: 'Олег', rating: 5, comment: 'Сильний сюжет і тактика.', createdAt: '2026-02-20' },
  { id: 'r2', gameId: 'g1', author: 'Марія', rating: 4, comment: 'Цікаві фракції, але є баги.', createdAt: '2026-02-25' },
  { id: 'r3', gameId: 'g1', author: 'Ігор', rating: 5, comment: 'Найкраща RPG року.', createdAt: '2026-03-01' },
  { id: 'r4', gameId: 'g2', author: 'Софія', rating: 4, comment: 'Швидка боївка на ПК.', createdAt: '2026-01-28' },
  { id: 'r5', gameId: 'g2', author: 'Денис', rating: 5, comment: 'Чудовий саундтрек.', createdAt: '2026-02-02' },
  { id: 'r6', gameId: 'g3', author: 'Аліна', rating: 4, comment: 'Атмосферний інді-горор.', createdAt: '2026-03-09' },
];
