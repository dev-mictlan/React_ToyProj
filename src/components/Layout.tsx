import { NavLink, Outlet, useMatch } from 'react-router';
import { useMonth } from '../hooks/useMonth';
import MonthPicker from './MonthPicker';

/** 모든 페이지에 공통으로 보이는 헤더 + 네비게이션. 각 페이지는 <Outlet /> 자리에 그려진다 */
export default function Layout() {
  const [month, setMonth] = useMonth();
  const query = `?month=${month}`; // 페이지를 이동해도 선택한 달을 유지
  // const isOverview = useMatch('/overview') !== null;
  const isCategories = useMatch('/categories') !== null;
  // const isWide = isOverview || isCategories; // 두 열을 보여주는 페이지는 넓게

  return (
    <div className='container wide'>
      <header className="header">
        <h1>가계부</h1>
        {/* 카테고리 페이지는 월과 상관없으므로 월 선택을 숨긴다 */}
        {!isCategories && <MonthPicker value={month} onChange={setMonth} />}
      </header>

      <nav className="nav">
        <NavLink to={`/${query}`} end>
          입력하기
        </NavLink>
        <NavLink to={`/overview${query}`}>한눈에 보기</NavLink>
        <NavLink to={`/categories${query}`}>카테고리</NavLink>
      </nav>

      <Outlet />
    </div>
  );
}
