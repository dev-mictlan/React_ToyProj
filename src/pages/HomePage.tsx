import Summary from '../components/Summary';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import { useMonth } from '../hooks/useMonth';
import { useTransactions } from '../hooks/useTransactions';
import { byMonth } from '../utils/transactions';

export default function HomePage() {
  const [month] = useMonth();
  const { data = [], isLoading, isError } = useTransactions();
  const monthly = byMonth(data, month);

  return (
    <div className="narrow">
      <Summary transactions={monthly} />
      <TransactionForm />

      {isLoading && <p className="empty">불러오는 중...</p>}
      {isError && <p className="error">내역을 불러오지 못했어요.</p>}
      {!isLoading && !isError && <TransactionList transactions={monthly} />}
    </div>
  );
}
