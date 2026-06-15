import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Account } from './accounts.model';
import { AccountsActions } from './accounts.actions';

export interface AccountsState extends EntityState<Account> {
  loading: boolean;
  error: string | null;
  selectedId: string | null;
}

export const adapter = createEntityAdapter<Account>();

const initialState: AccountsState = adapter.getInitialState({
  loading: false,
  error: null,
  selectedId: null,
});

export const accountsFeature = createFeature({
  name: 'accounts',
  reducer: createReducer(
    initialState,

    on(AccountsActions.loadAccounts, state => ({ ...state, loading: true, error: null })),
    on(AccountsActions.loadAccountsSuccess, (state, { accounts }) =>
      adapter.setAll(accounts, { ...state, loading: false })
    ),
    on(AccountsActions.loadAccountsFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),

    on(AccountsActions.createAccountSuccess, (state, { account }) =>
      adapter.addOne(account, state)
    ),
    on(AccountsActions.createAccountFailure, (state, { error }) => ({ ...state, error })),

    on(AccountsActions.selectAccount, (state, { id }) => ({ ...state, selectedId: id })),
  ),
});

// Entity adapter selectors — these take EntityState<Account> as input (used as projectors)
export const { selectAll, selectEntities: selectAccountEntities } = adapter.getSelectors();
