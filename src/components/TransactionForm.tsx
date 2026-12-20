import { useState, type FormEvent } from 'react';
import { useCategories } from '../hooks/useCategories';
import { useAddTransaction } from '../hooks/useTransactions';
import type { TransactionType } from '../types';
import { today, withComma } from '../utils/format';

export default function TransactionForm() {
  // 폼 입력값은 이 컴포넌트에서만 쓰이므로 useState로 관리
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState(''); // 쉼표 없는 숫자 문자열만 저장 ("15000")
  const [category, setCategory] = useState('');
  const [memo, setMemo] = useState('');
  const [date, setDate] = useState(today());

  const { data: categories } = useCategories();
  const addMutation = useAddTransaction();

  const options = categories?.[type] ?? [];
  // 고른 카테고리가 목록에 없으면(처음 로딩, 종류 변경, 카테고리 삭제/이름 변경) 첫 번째 항목을 쓴다.
  // useEffect로 state를 맞추는 대신 렌더링 중에 계산하면 더 단순하다.
  const selectedCategory = options.includes(category) ? category : (options[0] ?? '');

  const handleAmountChange = (input: string) => {
    const digits = input
      .replace(/\D/g, '') // 숫자 외의 문자(쉼표 포함) 제거
      .replace(/^0+/, '') // 앞자리 0 제거
      .slice(0, 12); // 최대 999,999,999,999원
    setAmount(digits);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = Number(amount);
    if (!value || value <= 0) {
      alert('금액을 올바르게 입력해주세요.');
      return;
    }
    if (!selectedCategory) return;

    addMutation.mutate(
      { type, amount: value, category: selectedCategory, memo: memo.trim(), date },
      {
        onSuccess: () => {
          setAmount('');
          setMemo('');
        },
      },
    );
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="type-toggle">
        <button
          type="button"
          className={type === 'expense' ? 'active expense' : ''}
          onClick={() => setType('expense')}
        >
          지출
        </button>
        <button
          type="button"
          className={type === 'income' ? 'active income' : ''}
          onClick={() => setType('income')}
        >
          수입
        </button>
      </div>

      <div className="row">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <select value={selectedCategory} onChange={(e) => setCategory(e.target.value)}>
          {options.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* type="number" 대신 text + inputMode: 스피너 버튼/휠 변경이 없고, 모바일에선 숫자 키패드가 뜬다 */}
      <div className="amount-input">
        <input
          type="text"
          inputMode="numeric"
          placeholder="금액"
          value={withComma(amount)}
          onChange={(e) => handleAmountChange(e.target.value)}
        />
        <span>원</span>
      </div>
      <input
        type="text"
        placeholder="메모 (선택)"
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
      />

      <button type="submit" className="submit" disabled={addMutation.isPending}>
        {addMutation.isPending ? '저장 중...' : '추가하기'}
      </button>
      {addMutation.isError && <p className="error">저장에 실패했어요. 다시 시도해주세요.</p>}
    </form>
  );
}
