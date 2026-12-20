import { DEFAULT_CATEGORIES, type Categories, type TransactionType } from '../types';
import { delay, readStorage, STORAGE_KEYS, writeStorage } from './storage';
import { loadTransactions, saveTransactions } from './transactions';

/**
 * 카테고리 가짜 API.
 * 검증에 실패하면 Error를 throw한다 → useMutation의 error로 전달되어 화면에 보여줄 수 있다.
 */

const load = () => readStorage<Categories>(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
const save = (value: Categories) => writeStorage(STORAGE_KEYS.categories, value);

function validateName(list: string[], name: string) {
  if (!name) throw new Error('카테고리 이름을 입력해주세요.');
  if (list.includes(name)) throw new Error(`'${name}'은(는) 이미 있는 카테고리예요.`);
}

export async function fetchCategories(): Promise<Categories> {
  await delay(200);
  return load();
}

export async function addCategory({ type, name }: { type: TransactionType; name: string }) {
  await delay(200);
  const categories = load();
  const trimmed = name.trim();
  validateName(categories[type], trimmed);

  save({ ...categories, [type]: [...categories[type], trimmed] });
}

export async function renameCategory({
  type,
  from,
  to,
}: {
  type: TransactionType;
  from: string;
  to: string;
}) {
  await delay(200);
  const categories = load();
  const trimmed = to.trim();
  if (trimmed === from) return; // 바뀐 게 없으면 아무것도 안 한다
  validateName(categories[type], trimmed);

  save({ ...categories, [type]: categories[type].map((c) => (c === from ? trimmed : c)) });

  // 기존 내역의 카테고리 이름도 같이 바꿔준다
  saveTransactions(
    loadTransactions().map((t) =>
      t.type === type && t.category === from ? { ...t, category: trimmed } : t,
    ),
  );
}

export async function deleteCategory({ type, name }: { type: TransactionType; name: string }) {
  await delay(200);
  const categories = load();
  if (categories[type].length <= 1) {
    throw new Error('카테고리는 최소 1개 이상 있어야 해요.');
  }

  const usedCount = loadTransactions().filter(
    (t) => t.type === type && t.category === name,
  ).length;
  if (usedCount > 0) {
    throw new Error(`'${name}'은(는) ${usedCount}건의 내역에서 사용 중이라 삭제할 수 없어요.`);
  }

  save({ ...categories, [type]: categories[type].filter((c) => c !== name) });
}
