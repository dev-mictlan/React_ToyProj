import type { NewTransaction, Transaction } from '../types';
import { delay, readStorage, STORAGE_KEYS, writeStorage } from './storage';

/**
 * 가짜 API: localStorage를 서버 DB처럼 사용한다.
 * 일부러 async + 지연을 넣어서 실제 서버 통신처럼 동작하게 만든다.
 * 나중에 진짜 백엔드가 생기면 이 파일만 fetch로 바꾸면 된다.
 */

export const loadTransactions = () => readStorage<Transaction[]>(STORAGE_KEYS.transactions, []);
export const saveTransactions = (list: Transaction[]) =>
  writeStorage(STORAGE_KEYS.transactions, list);

export async function fetchTransactions(): Promise<Transaction[]> {
  await delay(300);
  // 최신 날짜가 위로 오도록 정렬
  return loadTransactions().sort((a, b) => b.date.localeCompare(a.date));
}

export async function createTransaction(input: NewTransaction): Promise<Transaction> {
  await delay(300);
  const created: Transaction = { ...input, id: crypto.randomUUID() };
  saveTransactions([...loadTransactions(), created]);
  return created;
}

export async function deleteTransaction(id: string): Promise<void> {
  await delay(300);
  saveTransactions(loadTransactions().filter((t) => t.id !== id));
}
