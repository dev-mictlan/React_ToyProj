export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  memo: string;
  date: string; // YYYY-MM-DD
}

// 새로 추가할 때는 id가 없으므로 Omit으로 타입을 만든다
export type NewTransaction = Omit<Transaction, 'id'>;

export type Categories = Record<TransactionType, string[]>;

// 처음 실행할 때(저장된 카테고리가 없을 때) 쓰는 기본값
export const DEFAULT_CATEGORIES: Categories = {
  income: ['월급', '용돈', '이자', '부수입', '기타'],
  expense: ['식비', '교통', '쇼핑', '주거', '문화', '보험', '기타'],
};

export const TYPE_LABEL: Record<TransactionType, string> = {
  income: '수입',
  expense: '지출',
};
