import { createSelector } from '@ngrx/store';
import { accountsFeature, selectAll } from './accounts.reducer';

// selectState returns AccountsState which extends EntityState<Account>,
// so adapter projectors (selectAll, etc.) accept it directly.
const selectState = accountsFeature.selectAccountsState;

export const selectAllAccounts = createSelector(selectState, selectAll);

export const selectAccountById = (id: string) =>
  createSelector(selectAllAccounts, accounts => accounts.find(a => a.id === id) ?? null);

export const selectActiveAccounts = createSelector(
  selectAllAccounts,
  accounts => accounts.filter(a => a.isActive)
);

export const selectAccountsByType = (type: string) =>
  createSelector(selectAllAccounts, accounts => accounts.filter(a => a.type === type));

export const selectTotalAssets = createSelector(
  selectAllAccounts,
  accounts =>
    accounts.filter(a => a.type === 'ASSET' && a.normalBalance === 'DEBIT')
      .reduce((s, a) => s + a.balance, 0) -
    accounts.filter(a => a.type === 'ASSET' && a.normalBalance === 'CREDIT')
      .reduce((s, a) => s + a.balance, 0)
);

export const selectTotalLiabilities = createSelector(
  selectAllAccounts,
  accounts => accounts.filter(a => a.type === 'LIABILITY').reduce((s, a) => s + a.balance, 0)
);

export const selectNetIncome = createSelector(
  selectAllAccounts,
  accounts => {
    const revenue  = accounts.filter(a => a.type === 'REVENUE').reduce((s, a) => s + a.balance, 0);
    const expenses = accounts.filter(a => a.type === 'EXPENSE').reduce((s, a) => s + a.balance, 0);
    return revenue - expenses;
  }
);

export const selectAccountsLoading = accountsFeature.selectLoading;
export const selectAccountsError   = accountsFeature.selectError;
