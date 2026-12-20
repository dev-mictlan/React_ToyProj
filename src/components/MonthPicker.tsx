import { shiftMonth } from '../utils/format';

interface Props {
  value: string; // YYYY-MM
  onChange: (month: string) => void;
}

/** ‹ [2026-12] › : 이전/다음 달 버튼 + 직접 고르는 month 입력 */
export default function MonthPicker({ value, onChange }: Props) {
  return (
    <div className="month-picker">
      <button type="button" aria-label="이전 달" onClick={() => onChange(shiftMonth(value, -1))}>
        ‹
      </button>
      <input
        type="month"
        value={value}
        // 브라우저에서 값을 지우면 ""가 들어오므로 무시한다
        onChange={(e) => e.target.value && onChange(e.target.value)}
      />
      <button type="button" aria-label="다음 달" onClick={() => onChange(shiftMonth(value, 1))}>
        ›
      </button>
    </div>
  );
}
