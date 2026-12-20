import { useState, type FormEvent } from 'react';
import {
  useAddCategory,
  useCategories,
  useDeleteCategory,
  useRenameCategory,
} from '../hooks/useCategories';
import { TYPE_LABEL, type TransactionType } from '../types';

export default function CategoriesPage() {
  const { data: categories, isLoading, isError } = useCategories();

  if (isLoading) return <p className="empty">불러오는 중...</p>;
  if (isError || !categories) return <p className="error">카테고리를 불러오지 못했어요.</p>;

  return (
    <div className="overview">
      <CategorySection type="expense" names={categories.expense} />
      <CategorySection type="income" names={categories.income} />
    </div>
  );
}

/* ---------- 수입 / 지출 한 쪽 영역 ---------- */

interface SectionProps {
  type: TransactionType;
  names: string[];
}

function CategorySection({ type, names }: SectionProps) {
  const [newName, setNewName] = useState('');
  const addMutation = useAddCategory();

  const handleAdd = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addMutation.mutate({ type, name: newName }, { onSuccess: () => setNewName('') });
  };

  return (
    <section className="card">
      <div className="column-header">
        <h2>
          <span className={type}>{TYPE_LABEL[type]}</span> 카테고리 <small>{names.length}개</small>
        </h2>
      </div>

      <ul className="category-list">
        {names.map((name) => (
          // key에 name을 쓰면 이름이 바뀔 때 컴포넌트가 새로 만들어져 편집 상태가 자연스럽게 초기화된다
          <CategoryItem key={name} type={type} name={name} />
        ))}
      </ul>

      <form className="category-add" onSubmit={handleAdd}>
        <input
          placeholder="새 카테고리"
          value={newName}
          onChange={(e) => {
            setNewName(e.target.value);
            addMutation.reset(); // 다시 입력하면 이전 에러 메시지를 지운다
          }}
        />
        <button type="submit" className="submit" disabled={addMutation.isPending}>
          추가
        </button>
      </form>
      {addMutation.isError && <p className="error">{addMutation.error.message}</p>}
    </section>
  );
}

/* ---------- 카테고리 한 줄: 보기 모드 / 편집 모드 ---------- */

interface ItemProps {
  type: TransactionType;
  name: string;
}

function CategoryItem({ type, name }: ItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(name);

  // 각 줄이 자기만의 mutation을 가지므로 isPending, error도 줄마다 따로 관리된다
  const renameMutation = useRenameCategory();
  const deleteMutation = useDeleteCategory();
  const error = renameMutation.error ?? deleteMutation.error;
  const isBusy = renameMutation.isPending || deleteMutation.isPending;

  const startEdit = () => {
    deleteMutation.reset();
    setDraft(name);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    renameMutation.reset();
    setIsEditing(false);
  };

  const handleRename = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    renameMutation.mutate(
      { type, from: name, to: draft },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  const handleDelete = () => {
    if (!confirm(`'${name}' 카테고리를 삭제할까요?`)) return;
    deleteMutation.mutate({ type, name });
  };

  return (
    <li className={isBusy ? 'category-item busy' : 'category-item'}>
      {isEditing ? (
        <form className="category-row" onSubmit={handleRename}>
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && cancelEdit()}
          />
          <button type="submit" className="text-btn" disabled={isBusy}>
            저장
          </button>
          <button type="button" className="text-btn" onClick={cancelEdit}>
            취소
          </button>
        </form>
      ) : (
        <div className="category-row">
          <span className="category-name">{name}</span>
          <button className="text-btn" onClick={startEdit} disabled={isBusy}>
            수정
          </button>
          <button className="text-btn danger" onClick={handleDelete} disabled={isBusy}>
            삭제
          </button>
        </div>
      )}
      {error && <p className="error">{error.message}</p>}
    </li>
  );
}
