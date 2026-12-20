import type { Transaction, TransactionType } from '../types';

export const sumAmount = (list: Transaction[]) => list.reduce((sum, t) => sum + t.amount, 0);

export const byType = (list: Transaction[], type: TransactionType) =>
  list.filter((t) => t.type === type);

export const byMonth = (list: Transaction[], month: string) =>
  list.filter((t) => t.date.startsWith(month));

/** 카테고리별 합계를 금액이 큰 순서로 반환한다 */
export function groupByCategory(list: Transaction[]) {
  const totals: Record<string, number> = {};
  for (const t of list) {
    totals[t.category] = (totals[t.category] ?? 0) + t.amount;
  }
  return Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}
