import { useSearchParams } from 'react-router';
import { today } from '../utils/format';

/**
 * 선택한 달(YYYY-MM)을 URL의 ?month= 에 저장한다.
 * useState 대신 URL에 두면 페이지를 이동하거나 새로고침해도 값이 유지된다.
 */
export function useMonth() {
  const [searchParams, setSearchParams] = useSearchParams();
  const month = searchParams.get('month') ?? today().slice(0, 7);

  const setMonth = (next: string) => {
    setSearchParams((prev) => {
      prev.set('month', next);
      return prev;
    });
  };

  return [month, setMonth] as const;
}
