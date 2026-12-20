import Summary from '../components/Summary';
import TransactionList from '../components/TransactionList';
import { useMonth } from '../hooks/useMonth';
import { useTransactions } from '../hooks/useTransactions';
import type { Transaction, TransactionType } from '../types';
import { formatWon } from '../utils/format';
import { byMonth, byType, groupByCategory, sumAmount } from '../utils/transactions';

export default function OverviewPage() {
  const [month] = useMonth();
  const { data = [], isLoading, isError } = useTransactions();

  if (isLoading) return <p className="empty">불러오는 중...</p>;
  if (isError) return <p className="error">내역을 불러오지 못했어요.</p>;

  const monthly = byMonth(data, month);

  return (
    <>
      <Summary transactions={monthly} />
      <div className="overview">
        <TypeColumn type="expense" transactions={byType(monthly, 'expense')} />
        <TypeColumn type="income" transactions={byType(monthly, 'income')} />
      </div>
    </>
  );
}

interface ColumnProps {
  type: TransactionType;
  transactions: Transaction[];
}

/** 수입 또는 지출 한 쪽 열: 합계 → 카테고리별 비율 → 상세 목록 */
function TypeColumn({ type, transactions }: ColumnProps) {
  const label = type === 'income' ? '수입' : '지출';
  const total = sumAmount(transactions);
  const categories = groupByCategory(transactions);

  return (
    <section className="overview-column">
      <div className="card">
        <div className="column-header">
          <h2>
            {label} <small>{transactions.length}건</small>
          </h2>
          <strong className={type}>{formatWon(total)}</strong>
        </div>

        {categories.length > 0 && (
          <ul className="breakdown">
            {categories.map(({ category, amount }) => {
              const percent = Math.round((amount / total) * 100);
              return (
                <li key={category}>
                  <div className="breakdown-label">
                    <span>{category}</span>
                    <span>
                      {formatWon(amount)} <small>({percent}%)</small>
                    </span>
                  </div>
                  <div className="bar">
                    <div className={`bar-fill ${type}`} style={{ width: `${percent}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <TransactionList transactions={transactions} />
    </section>
  );
}
