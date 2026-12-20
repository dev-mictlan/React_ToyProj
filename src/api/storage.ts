/** localStorage 읽기/쓰기 공통 함수. 여러 가짜 API가 같이 쓴다 */

export const STORAGE_KEYS = {
  transactions: 'ledger.transactions',
  categories: 'ledger.categories',
} as const;

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function readStorage<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : fallback;
}

export function writeStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}
