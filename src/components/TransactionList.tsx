import { useDeleteTransaction } from '../hooks/useTransactions';
import type { Transaction } from '../types';
import { formatWon } from '../utils/format';

interface Props {
  transactions: Transaction[];
}

export default function TransactionList({ transactions }: Props) {
  const deleteMutation = useDeleteTransaction();

  if (transactions.length === 0) {
    return <p className="empty">아직 내역이 없어요. 첫 내역을 추가해보세요!</p>;
  }

  return (
    <ul className="list">
      {transactions.map((t) => {
        // variables: 현재 진행 중인 mutate()에 넘긴 값 → 삭제 중인 항목만 표시할 수 있다
        const isDeleting = deleteMutation.isPending && deleteMutation.variables === t.id;
        return (
          <li key={t.id} className={`card item ${isDeleting ? 'deleting' : ''}`}>
            <div className="item-info">
              <span className="item-category">{t.category}</span>
              <span className="item-memo">{t.memo || '-'}</span>
              <span className="item-date">{t.date}</span>
            </div>
            <strong className={t.type}>
              {t.type === 'income' ? '+' : '-'}
              {formatWon(t.amount)}
            </strong>
            <button
              className="delete"
              aria-label="삭제"
              disabled={isDeleting}
              onClick={() => deleteMutation.mutate(t.id)}
            >
              ✕
            </button>
          </li>
        );
      })}
    </ul>
  );
}
