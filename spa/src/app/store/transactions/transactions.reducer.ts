import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Transaction } from './transactions.model';
import { TransactionsActions } from './transactions.actions';

export interface TransactionsState extends EntityState<Transaction> {
  loading: boolean;
  error: string | null;
  selectedId: string | null;
}

const adapter = createEntityAdapter<Transaction>();

const initialState: TransactionsState = adapter.getInitialState({
  loading: false,
  error: null,
  selectedId: null,
});

export const transactionsFeature = createFeature({
  name: 'transactions',
  reducer: createReducer(
    initialState,

    on(TransactionsActions.loadTransactions, state => ({ ...state, loading: true, error: null })),
    on(TransactionsActions.loadTransactionsSuccess, (state, { transactions }) =>
      adapter.setAll(transactions, { ...state, loading: false })
    ),
    on(TransactionsActions.loadTransactionsFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),

    on(TransactionsActions.createTransactionSuccess, (state, { transaction }) =>
      adapter.addOne(transaction, state)
    ),
    on(TransactionsActions.createTransactionFailure, (state, { error }) => ({ ...state, error })),

    on(TransactionsActions.selectTransaction, (state, { id }) => ({ ...state, selectedId: id })),
  ),
});

export const {
  selectTransactionsState,
  selectLoading: selectTransactionsLoading,
  selectError: selectTransactionsError,
  selectSelectedId: selectSelectedTransactionId,
} = transactionsFeature;

export const { selectAll: selectAllTransactions, selectEntities: selectTransactionEntities } =
  adapter.getSelectors();
