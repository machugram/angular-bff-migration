import { createSelector } from '@ngrx/store';
import { transactionsFeature, selectAllTransactions } from './transactions.reducer';

const selectState = transactionsFeature.selectTransactionsState;

export const selectAllTransactionsList = createSelector(selectState, selectAllTransactions);

export const selectRecentTransactions = createSelector(
  selectAllTransactionsList,
  txns => [...txns].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10)
);

export const selectPostedTransactions = createSelector(
  selectAllTransactionsList,
  txns => txns.filter(t => t.status === 'POSTED')
);

export const selectTransactionsLoading = transactionsFeature.selectLoading;
export const selectTransactionsError = transactionsFeature.selectError;
