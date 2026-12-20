export const formatWon = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** "1234" → "1,234" (입력창 표시용). 빈 문자열은 그대로 */
export const withComma = (digits: string) =>
  digits ? Number(digits).toLocaleString('ko-KR') : '';

/** "2026-01"에서 delta개월 이동한 "YYYY-MM"을 반환한다. Date가 연도 넘김(12월→1월)을 알아서 처리해준다 */
export const shiftMonth = (month: string, delta: number) => {
  const [year, mon] = month.split('-').map(Number);
  const d = new Date(year, mon - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

// toISOString()은 UTC 기준이라 한국 시간 오전 9시 전에는 하루 전 날짜가 나온다 → 로컬 기준으로 만든다
export const today = () => {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
};
