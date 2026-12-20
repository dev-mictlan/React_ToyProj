import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTransaction, deleteTransaction, fetchTransactions } from '../api/transactions';

// 쿼리 키를 한 곳에서 관리하면 오타로 인한 버그를 막을 수 있다
export const transactionKeys = {
  all: ['transactions'] as const,
};

/** 조회: useQuery */
export function useTransactions() {
  return useQuery({
    queryKey: transactionKeys.all,
    queryFn: fetchTransactions,
  });
}

/** 추가: useMutation → 성공하면 목록 쿼리를 무효화해서 다시 불러온다 */
export function useAddTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionKeys.all });
    },
  });
}

/** 삭제: useMutation */
export function useDeleteTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionKeys.all });
    },
  });
}
