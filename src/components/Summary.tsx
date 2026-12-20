import type { Transaction } from '../types';
import { formatWon } from '../utils/format';
import { byType, sumAmount } from '../utils/transactions';

interface Props {
  transactions: Transaction[];
}

export default function Summary({ transactions }: Props) {
  // 합계는 transactions에서 계산 가능한 "파생 값"이므로 state로 따로 두지 않는다
  const income = sumAmount(byType(transactions, 'income'));
  const expense = sumAmount(byType(transactions, 'expense'));

  return (
    <section className="card summary">
      <div>
        <span>수입</span>
        <strong className="income">{formatWon(income)}</strong>
      </div>
      <div>
        <span>지출</span>
        <strong className="expense">{formatWon(expense)}</strong>
      </div>
      <div>
        <span>잔액</span>
        <strong>{formatWon(income - expense)}</strong>
      </div>
    </section>
  );
}
